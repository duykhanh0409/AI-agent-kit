---
name: ios-architecture
description: iOS architectural patterns - MVVM, Coordinator, Clean Architecture
version: 1.0.0
languages: [swift]
platforms: [ios]
tags: [architecture, mvvm, coordinator, clean-architecture, patterns]
---

# iOS Architecture Patterns

Guide for choosing and implementing iOS architectural patterns.

## Decision Matrix

| Project Size | Recommended | Reasoning |
|--------------|-------------|-----------|
| Small (1-3 screens) | MVC | Minimal overhead, Apple's default |
| Medium (4-15 screens) | MVVM | Testable, separates UI logic |
| Large (15+ screens) | Clean Architecture | Scalable, modular, team-friendly |
| Complex navigation | Add Coordinator | Decouples navigation |

## MVVM (Model-View-ViewModel)

**When to use:** Medium apps, SwiftUI/Combine projects, testability focus

```swift
// ViewModel
class UserViewModel: ObservableObject {
    @Published var users: [User] = []
    private let repository: UserRepository

    func fetchUsers() async {
        users = await repository.getUsers()
    }
}

// SwiftUI View
struct UserListView: View {
    @StateObject private var viewModel = UserViewModel()

    var body: some View {
        List(viewModel.users) { user in
            Text(user.name)
        }
        .task { await viewModel.fetchUsers() }
    }
}
```

**Benefits:** Testable, reactive, clean separation
**Drawbacks:** Boilerplate, learning curve

## Coordinator Pattern

**When to use:** Complex navigation, deep linking, A/B testing flows

```swift
protocol Coordinator {
    func start()
}

class AppCoordinator: Coordinator {
    private let navigationController: UINavigationController

    func start() {
        let viewModel = HomeViewModel()
        let homeVC = HomeViewController(viewModel: viewModel)
        homeVC.coordinator = self
        navigationController.setViewControllers([homeVC], animated: false)
    }

    func showDetail(user: User) {
        let detailCoordinator = DetailCoordinator(navigationController, user: user)
        detailCoordinator.start()
    }
}
```

**Benefits:** Centralized navigation, reusable flows
**Drawbacks:** Extra abstraction layer

## Clean Architecture

**When to use:** Large teams, long-term projects, multiple platforms

**Layers:**
1. **Domain** - Business logic, entities, use cases
2. **Data** - Repositories, API clients, Core Data
3. **Presentation** - ViewModels, Views, Coordinators

**Dependency Rule:** Inner layers don't know outer layers exist.

See `references/clean-architecture.md` for detailed implementation.

## Reference Files

- `references/mvvm-pattern.md` - MVVM with Combine/SwiftUI
- `references/coordinator-pattern.md` - Navigation coordination
- `references/clean-architecture.md` - Enterprise-grade structure
