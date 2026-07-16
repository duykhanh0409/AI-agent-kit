# Mocking Strategies

## Protocol-Based Mocking

### Define Protocol
```swift
protocol UserRepositoryProtocol {
    func getUser(id: String) async throws -> User
    func getUsers() async throws -> [User]
    func saveUser(_ user: User) async throws
}
```

### Production Implementation
```swift
class UserRepository: UserRepositoryProtocol {
    private let apiClient: APIClient

    func getUser(id: String) async throws -> User {
        try await apiClient.fetchUser(id: id)
    }

    func getUsers() async throws -> [User] {
        try await apiClient.fetchUsers()
    }

    func saveUser(_ user: User) async throws {
        try await apiClient.updateUser(user)
    }
}
```

### Mock Implementation
```swift
class MockUserRepository: UserRepositoryProtocol {
    var getUserCalled = false
    var getUsersCount = 0
    var saveUserCalled = false

    var userToReturn: User?
    var usersToReturn: [User] = []
    var errorToThrow: Error?

    func getUser(id: String) async throws -> User {
        getUserCalled = true

        if let error = errorToThrow {
            throw error
        }

        guard let user = userToReturn else {
            throw MockError.noUserSet
        }

        return user
    }

    func getUsers() async throws -> [User] {
        getUsersCount += 1

        if let error = errorToThrow {
            throw error
        }

        return usersToReturn
    }

    func saveUser(_ user: User) async throws {
        saveUserCalled = true

        if let error = errorToThrow {
            throw error
        }
    }

    enum MockError: Error {
        case noUserSet
    }
}
```

### Using Mock in Tests
```swift
class UserViewModelTests: XCTestCase {
    var sut: UserViewModel!
    var mockRepository: MockUserRepository!

    override func setUp() {
        mockRepository = MockUserRepository()
        sut = UserViewModel(repository: mockRepository)
    }

    func testFetchUserSuccess() async {
        // Given
        let expectedUser = User(id: "123", name: "John")
        mockRepository.userToReturn = expectedUser

        // When
        await sut.fetchUser(id: "123")

        // Then
        XCTAssertTrue(mockRepository.getUserCalled)
        XCTAssertEqual(sut.user?.id, "123")
        XCTAssertEqual(sut.user?.name, "John")
    }

    func testFetchUserFailure() async {
        // Given
        mockRepository.errorToThrow = NetworkError.serverError

        // When
        await sut.fetchUser(id: "123")

        // Then
        XCTAssertTrue(mockRepository.getUserCalled)
        XCTAssertNotNil(sut.errorMessage)
    }
}
```

## Dependency Injection

### Constructor Injection
```swift
class UserViewModel {
    private let repository: UserRepositoryProtocol

    init(repository: UserRepositoryProtocol) {
        self.repository = repository
    }
}

// Production
let viewModel = UserViewModel(repository: UserRepository())

// Testing
let viewModel = UserViewModel(repository: MockUserRepository())
```

### Property Injection
```swift
class UserService {
    var repository: UserRepositoryProtocol = UserRepository()

    func fetchUser(id: String) async throws -> User {
        try await repository.getUser(id: id)
    }
}

// Testing
let service = UserService()
service.repository = MockUserRepository()
```

### DI Container
```swift
class DIContainer {
    static let shared = DIContainer()

    var userRepository: UserRepositoryProtocol = UserRepository()
    var authService: AuthServiceProtocol = AuthService()

    // For testing
    static func makeTestContainer() -> DIContainer {
        let container = DIContainer()
        container.userRepository = MockUserRepository()
        container.authService = MockAuthService()
        return container
    }
}
```

## Mock URLSession

```swift
class MockURLSession: URLSession {
    var data: Data?
    var response: URLResponse?
    var error: Error?

    override func data(for request: URLRequest) async throws -> (Data, URLResponse) {
        if let error = error {
            throw error
        }

        guard let data = data, let response = response else {
            throw URLError(.badServerResponse)
        }

        return (data, response)
    }
}

// Usage
class APIClientTests: XCTestCase {
    func testFetchUser() async throws {
        let mockSession = MockURLSession()
        let sut = APIClient(session: mockSession)

        // Given
        let userData = try JSONEncoder().encode(User(id: "123", name: "John"))
        mockSession.data = userData
        mockSession.response = HTTPURLResponse(
            url: URL(string: "https://api.example.com")!,
            statusCode: 200,
            httpVersion: nil,
            headerFields: nil
        )

        // When
        let user = try await sut.fetchUser(id: "123")

        // Then
        XCTAssertEqual(user.id, "123")
    }
}
```

## Spy Pattern (Recording Calls)

```swift
class SpyUserRepository: UserRepositoryProtocol {
    private(set) var getUserCalls: [(id: String)] = []
    private(set) var saveUserCalls: [User] = []

    var usersToReturn: [User] = []

    func getUser(id: String) async throws -> User {
        getUserCalls.append((id: id))
        return usersToReturn.first { $0.id == id }!
    }

    func getUsers() async throws -> [User] {
        usersToReturn
    }

    func saveUser(_ user: User) async throws {
        saveUserCalls.append(user)
    }
}

// Test
func testSaveUser() async throws {
    let spy = SpyUserRepository()
    let sut = UserService(repository: spy)

    let user = User(id: "123", name: "John")
    try await sut.saveUser(user)

    XCTAssertEqual(spy.saveUserCalls.count, 1)
    XCTAssertEqual(spy.saveUserCalls.first?.id, "123")
}
```

## Fake Implementation

```swift
class FakeUserRepository: UserRepositoryProtocol {
    private var users: [String: User] = [:]

    func getUser(id: String) async throws -> User {
        guard let user = users[id] else {
            throw RepositoryError.notFound
        }
        return user
    }

    func getUsers() async throws -> [User] {
        Array(users.values)
    }

    func saveUser(_ user: User) async throws {
        users[user.id] = user
    }
}
```

## Third-Party Mock Libraries

### Mockingbird (Code Generation)
```swift
// Install via SPM: https://github.com/birdrides/mockingbird

import Mockingbird
@testable import MyApp

class UserServiceTests: XCTestCase {
    var mockRepository: UserRepositoryProtocolMock!
    var sut: UserService!

    override func setUp() {
        mockRepository = mock(UserRepositoryProtocol.self)
        sut = UserService(repository: mockRepository)
    }

    func testFetchUser() async {
        // Given
        given(await mockRepository.getUser(id: any()))
            .willReturn(User(id: "123", name: "John"))

        // When
        let user = await sut.fetchUser(id: "123")

        // Then
        verify(await mockRepository.getUser(id: "123")).wasCalled()
        XCTAssertEqual(user?.name, "John")
    }
}
```

## Best Practices

1. **Use protocols** for all dependencies
2. **Inject dependencies** via constructor
3. **Keep mocks simple** - return data, throw errors, record calls
4. **One mock per protocol** - don't share across tests
5. **Test both success and failure** cases
6. **Verify calls when needed** (spy pattern)
7. **Use fakes for complex logic** (in-memory storage)
