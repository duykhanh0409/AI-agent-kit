# Error Handling Patterns

## Throwing Functions

```swift
enum NetworkError: Error {
    case invalidURL
    case noData
    case decodingFailed
    case serverError(statusCode: Int)
}

// Throwing function
func fetchUser(id: String) throws -> User {
    guard let url = URL(string: "https://api.example.com/users/\(id)") else {
        throw NetworkError.invalidURL
    }

    let (data, response) = try await URLSession.shared.data(from: url)

    guard let httpResponse = response as? HTTPURLResponse else {
        throw NetworkError.noData
    }

    guard httpResponse.statusCode == 200 else {
        throw NetworkError.serverError(statusCode: httpResponse.statusCode)
    }

    do {
        return try JSONDecoder().decode(User.self, from: data)
    } catch {
        throw NetworkError.decodingFailed
    }
}

// Call site
do {
    let user = try fetchUser(id: "123")
    print(user.name)
} catch NetworkError.invalidURL {
    print("Invalid URL")
} catch NetworkError.serverError(let code) {
    print("Server error: \(code)")
} catch {
    print("Unknown error: \(error)")
}
```

## Result Type

```swift
// Return Result instead of throwing
func fetchUser(id: String) async -> Result<User, NetworkError> {
    guard let url = URL(string: "https://api.example.com/users/\(id)") else {
        return .failure(.invalidURL)
    }

    do {
        let (data, _) = try await URLSession.shared.data(from: url)
        let user = try JSONDecoder().decode(User.self, from: data)
        return .success(user)
    } catch {
        return .failure(.decodingFailed)
    }
}

// Call site
let result = await fetchUser(id: "123")
switch result {
case .success(let user):
    print(user.name)
case .failure(let error):
    print("Error: \(error)")
}

// Or with if case
if case .success(let user) = result {
    print(user.name)
}
```

## Custom Error Types

```swift
// Detailed error with context
struct UserError: Error {
    let code: ErrorCode
    let message: String
    let underlyingError: Error?

    enum ErrorCode {
        case notFound
        case unauthorized
        case serverError
        case unknown
    }
}

// LocalizedError for user-facing messages
enum ValidationError: LocalizedError {
    case emptyName
    case invalidEmail
    case weakPassword

    var errorDescription: String? {
        switch self {
        case .emptyName:
            return "Name cannot be empty"
        case .invalidEmail:
            return "Please enter a valid email address"
        case .weakPassword:
            return "Password must be at least 8 characters"
        }
    }

    var recoverySuggestion: String? {
        switch self {
        case .emptyName:
            return "Please enter your name"
        case .invalidEmail:
            return "Use format: user@example.com"
        case .weakPassword:
            return "Include letters, numbers, and symbols"
        }
    }
}
```

## Async Throws

```swift
// Modern async/await with throws
func fetchUsers() async throws -> [User] {
    let url = URL(string: "https://api.example.com/users")!
    let (data, _) = try await URLSession.shared.data(from: url)
    return try JSONDecoder().decode([User].self, from: data)
}

// Call site
Task {
    do {
        let users = try await fetchUsers()
        print("Fetched \(users.count) users")
    } catch {
        print("Failed: \(error)")
    }
}
```

## Try? and Try!

```swift
// try? converts error to nil
let user = try? fetchUser(id: "123")  // Optional<User>

// try! crashes on error (use sparingly)
let user = try! fetchUser(id: "123")  // User (or crash)

// Use case for try?
let config = try? JSONDecoder().decode(Config.self, from: data) ?? Config.default
```

## Error Propagation

```swift
// Propagate error up the call stack
func processUser(id: String) throws -> ProcessedUser {
    let user = try fetchUser(id: id)  // Propagates error
    let validated = try validateUser(user)  // Propagates error
    return ProcessedUser(from: validated)
}

// Catch and rethrow with context
func processUser(id: String) throws -> ProcessedUser {
    do {
        let user = try fetchUser(id: id)
        return try validateUser(user)
    } catch {
        throw ProcessingError.userFetchFailed(underlyingError: error)
    }
}
```

## Recoverable vs Fatal Errors

```swift
// Recoverable: use throws or Result
func parseJSON(_ data: Data) throws -> User {
    try JSONDecoder().decode(User.self, from: data)
}

// Fatal: use precondition, fatalError
func configure(with config: Config?) {
    guard let config = config else {
        preconditionFailure("Config must be set before use")
    }
    // ...
}

// Assertions (debug only)
func processPositive(_ value: Int) {
    assert(value > 0, "Value must be positive")
    // ...
}
```

## Error Recovery

```swift
// Retry logic
func fetchUserWithRetry(id: String, maxRetries: Int = 3) async throws -> User {
    var lastError: Error?

    for attempt in 1...maxRetries {
        do {
            return try await fetchUser(id: id)
        } catch {
            lastError = error
            if attempt < maxRetries {
                try await Task.sleep(nanoseconds: UInt64(attempt) * 1_000_000_000)
            }
        }
    }

    throw lastError!
}

// Fallback values
func loadConfig() -> Config {
    do {
        return try loadRemoteConfig()
    } catch {
        print("Using default config: \(error)")
        return Config.default
    }
}
```

## Error Chaining (Result)

```swift
// Chain operations that can fail
func processUserPipeline(id: String) async -> Result<ProcessedUser, Error> {
    await fetchUser(id: id)
        .flatMap { user in
            validateUser(user)
        }
        .flatMap { validUser in
            enrichUser(validUser)
        }
        .map { enrichedUser in
            ProcessedUser(from: enrichedUser)
        }
}

// Short-circuits on first error
```

## Never Type

```swift
// Function that never returns
func crashApp(with message: String) -> Never {
    fatalError(message)
}

// Exhaustive switch with Never
enum State {
    case loading
    case loaded(Data)
    case failed(Error)
}

func handle(state: State) -> Data {
    switch state {
    case .loading:
        fatalError("Unexpected loading state")
    case .loaded(let data):
        return data
    case .failed(let error):
        crashApp(with: "Fatal error: \(error)")
    }
}
```

## Error Logging

```swift
import OSLog

let logger = Logger(subsystem: "com.example.app", category: "networking")

func fetchUser(id: String) async throws -> User {
    do {
        logger.info("Fetching user: \(id)")
        let user = try await performFetch(id: id)
        logger.debug("Successfully fetched user: \(user.id)")
        return user
    } catch {
        logger.error("Failed to fetch user \(id): \(error.localizedDescription)")
        throw error
    }
}
```

## Best Practices

1. **Use throws** for synchronous errors
2. **Use Result** when storing/passing error state
3. **Use async throws** for asynchronous errors
4. **Define custom errors** with clear cases
5. **Provide context** in error messages
6. **Don't silently ignore errors** (avoid empty catch)
7. **Use try?** only when failure is acceptable
8. **Never use try!** in production code
9. **Implement LocalizedError** for user-facing errors
10. **Log errors** with appropriate detail

## Decision Guide

| Scenario | Pattern | Example |
|----------|---------|---------|
| Synchronous operation | throws | `func parse() throws -> Data` |
| Asynchronous operation | async throws | `func fetch() async throws -> User` |
| Storing error state | Result | `@Published var state: Result<User, Error>` |
| User-facing errors | LocalizedError | Display in alert |
| Programmer errors | precondition/assert | Validate assumptions |
| Unrecoverable errors | fatalError | Critical failures |
| Optional failure | try? | Non-critical operations |
