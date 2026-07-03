# Clean Architecture

## Layer Structure

```
MyApp/
├── Domain/
│   ├── Entities/
│   ├── UseCases/
│   └── RepositoryInterfaces/
├── Data/
│   ├── Repositories/
│   ├── Network/
│   └── Persistence/
└── Presentation/
    ├── Scenes/
    ├── ViewModels/
    └── Coordinators/
```

## Domain Layer (Business Logic)

### Entities
```swift
// Domain/Entities/User.swift
struct User {
    let id: String
    let name: String
    let email: String
    let isVerified: Bool

    func displayName() -> String {
        isVerified ? "\(name) ✓" : name
    }
}
```

### Repository Interface (Protocol)
```swift
// Domain/RepositoryInterfaces/UserRepositoryProtocol.swift
protocol UserRepositoryProtocol {
    func getUser(id: String) async throws -> User
    func getUsers() async throws -> [User]
    func updateUser(_ user: User) async throws
}
```

### Use Case
```swift
// Domain/UseCases/GetUserUseCase.swift
protocol GetUserUseCaseProtocol {
    func execute(userID: String) async throws -> User
}

class GetUserUseCase: GetUserUseCaseProtocol {
    private let repository: UserRepositoryProtocol

    init(repository: UserRepositoryProtocol) {
        self.repository = repository
    }

    func execute(userID: String) async throws -> User {
        let user = try await repository.getUser(id: userID)

        // Business validation
        guard !user.email.isEmpty else {
            throw DomainError.invalidEmail
        }

        return user
    }
}
```

## Data Layer (Implementation)

### API Models (DTOs)
```swift
// Data/Network/DTOs/UserDTO.swift
struct UserDTO: Codable {
    let id: String
    let name: String
    let email: String
    let verified: Bool

    func toDomain() -> User {
        User(id: id, name: name, email: email, isVerified: verified)
    }
}
```

### API Client
```swift
// Data/Network/UserAPIClient.swift
protocol UserAPIClientProtocol {
    func fetchUser(id: String) async throws -> UserDTO
}

class UserAPIClient: UserAPIClientProtocol {
    private let session: URLSession
    private let baseURL: URL

    func fetchUser(id: String) async throws -> UserDTO {
        let url = baseURL.appendingPathComponent("users/\(id)")
        let (data, _) = try await session.data(from: url)
        return try JSONDecoder().decode(UserDTO.self, from: data)
    }
}
```

### Repository Implementation
```swift
// Data/Repositories/UserRepository.swift
class UserRepository: UserRepositoryProtocol {
    private let apiClient: UserAPIClientProtocol
    private let cache: CacheProtocol

    init(apiClient: UserAPIClientProtocol, cache: CacheProtocol) {
        self.apiClient = apiClient
        self.cache = cache
    }

    func getUser(id: String) async throws -> User {
        // Check cache first
        if let cachedUser: User = cache.get(key: "user_\(id)") {
            return cachedUser
        }

        // Fetch from API
        let userDTO = try await apiClient.fetchUser(id: id)
        let user = userDTO.toDomain()

        // Update cache
        cache.set(key: "user_\(id)", value: user)

        return user
    }

    func getUsers() async throws -> [User] {
        // Implementation
        []
    }

    func updateUser(_ user: User) async throws {
        // Implementation
    }
}
```

## Presentation Layer

### ViewModel
```swift
// Presentation/ViewModels/UserProfileViewModel.swift
@MainActor
class UserProfileViewModel: ObservableObject {
    @Published var user: User?
    @Published var isLoading = false
    @Published var errorMessage: String?

    private let getUserUseCase: GetUserUseCaseProtocol

    init(getUserUseCase: GetUserUseCaseProtocol) {
        self.getUserUseCase = getUserUseCase
    }

    func loadUser(id: String) async {
        isLoading = true
        errorMessage = nil

        do {
            user = try await getUserUseCase.execute(userID: id)
        } catch {
            errorMessage = error.localizedDescription
        }

        isLoading = false
    }
}
```

### View
```swift
// Presentation/Scenes/UserProfileView.swift
struct UserProfileView: View {
    @StateObject private var viewModel: UserProfileViewModel
    let userID: String

    init(userID: String, viewModel: UserProfileViewModel) {
        self.userID = userID
        _viewModel = StateObject(wrappedValue: viewModel)
    }

    var body: some View {
        Group {
            if viewModel.isLoading {
                ProgressView()
            } else if let user = viewModel.user {
                VStack {
                    Text(user.displayName())
                    Text(user.email)
                }
            } else if let error = viewModel.errorMessage {
                Text("Error: \(error)")
            }
        }
        .task {
            await viewModel.loadUser(id: userID)
        }
    }
}
```

## Dependency Injection Container

```swift
// DI/DIContainer.swift
class DIContainer {
    static let shared = DIContainer()

    // MARK: - Data Layer
    lazy var userAPIClient: UserAPIClientProtocol = UserAPIClient(
        session: URLSession.shared,
        baseURL: URL(string: "https://api.example.com")!
    )

    lazy var userRepository: UserRepositoryProtocol = UserRepository(
        apiClient: userAPIClient,
        cache: CacheManager.shared
    )

    // MARK: - Domain Layer
    lazy var getUserUseCase: GetUserUseCaseProtocol = GetUserUseCase(
        repository: userRepository
    )

    // MARK: - Presentation Layer
    func makeUserProfileViewModel() -> UserProfileViewModel {
        UserProfileViewModel(getUserUseCase: getUserUseCase)
    }
}
```

## Dependency Rule

**Inner layers NEVER depend on outer layers:**
- Domain doesn't import Data or Presentation
- Data imports Domain (protocols), not Presentation
- Presentation imports Domain and Data (for DI)

**Benefits:**
- **Testable**: Mock repositories, use cases easily
- **Scalable**: Add features without breaking existing code
- **Maintainable**: Clear boundaries and responsibilities
