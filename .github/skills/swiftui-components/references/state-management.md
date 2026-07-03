# State Management

## Property Wrappers
```swift
struct CounterView: View {
    @State private var count = 0              // Local state
    @Binding var externalCount: Int           // Two-way binding from parent

    var body: some View {
        VStack {
            Text("Count: \(count)")
            Button("Increment") { count += 1 }
        }
    }
}
```

## ObservableObject (iOS 13+)
```swift
class UserViewModel: ObservableObject {
    @Published var name = ""
    @Published var isLoading = false

    func fetchUser() async {
        isLoading = true
        // fetch...
        isLoading = false
    }
}

struct UserView: View {
    @StateObject private var vm = UserViewModel()  // Owns the object
    var body: some View {
        Text(vm.name)
            .task { await vm.fetchUser() }
    }
}
```

## @Observable (iOS 17+)
```swift
@Observable
class AppState {
    var currentUser: User?
    var isLoggedIn: Bool { currentUser != nil }
}

// No @Published needed, automatic tracking
```

## Environment
```swift
@Environment(\.colorScheme) var colorScheme
@Environment(\.dismiss) var dismiss
@EnvironmentObject var appState: AppState  // Injected via .environmentObject()
```

## Cheat Sheet
| Wrapper | Owns? | Source | Use |
|---------|-------|--------|-----|
| @State | Yes | Local | Simple value types |
| @Binding | No | Parent | Two-way child binding |
| @StateObject | Yes | Local | ObservableObject creation |
| @ObservedObject | No | Parent | ObservableObject from parent |
| @EnvironmentObject | No | Ancestor | Shared across tree |
