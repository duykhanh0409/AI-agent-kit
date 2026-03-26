# Swift Style Guide

## Naming Conventions
- **Types**: UpperCamelCase for classes, structs, enums, protocols
  ```swift
  class UserProfileViewModel { }
  struct NetworkRequest { }
  enum LoadingState { }
  protocol DataProviding { }
  ```
- **Functions & Properties**: lowerCamelCase
  ```swift
  func fetchUserData() { }
  var isLoading: Bool = false
  ```
- **Protocols**: Use -able, -ing suffixes for capabilities
  ```swift
  protocol Cancelable { }
  protocol NetworkProviding { }
  ```
- **Constants**: lowerCamelCase for local, UpperCamelCase for static
  ```swift
  let maxRetryCount = 3
  static let DefaultTimeout = 30.0
  ```

## File Organization
Use MARK comments for sections in order:
```swift
// MARK: - Properties
// MARK: - Initialization
// MARK: - Lifecycle
// MARK: - Public Methods
// MARK: - Private Methods
// MARK: - Protocol Conformance
```

## Type Preferences
- **Struct Over Class**: Use struct by default unless reference semantics needed
  ```swift
  struct User { } // Preferred
  class ViewModel: ObservableObject { } // When reference needed
  ```
- **Enum for State**: Model finite states with enums
  ```swift
  enum LoadingState {
      case idle, loading, success(Data), failure(Error)
  }
  ```
- **No Force Unwrap**: Use optional binding, nil coalescing, or guard
  ```swift
  // Bad
  let name = user.name!

  // Good
  guard let name = user.name else { return }
  let name = user.name ?? "Unknown"
  ```

## SwiftUI Patterns
- **Extract Views**: At 3+ subviews or when body exceeds 50 lines
  ```swift
  var body: some View {
      VStack {
          HeaderView()
          ContentView()
          FooterView()
      }
  }
  ```
- **State Management**:
  - `@State` for simple view-local state
  - `@Published` in ObservableObject for shared state
  - `@StateObject` for view-owned objects
  - `@ObservedObject` for passed objects
  - `@EnvironmentObject` for app-wide dependencies
- **ViewModifiers**: Extract reusable styling
  ```swift
  struct CardStyle: ViewModifier { }
  extension View {
      func cardStyle() -> some View {
          modifier(CardStyle())
      }
  }
  ```

## Error Handling
- **Result Type**: For async operations with success/failure
  ```swift
  func fetchData() async -> Result<Data, NetworkError> { }
  ```
- **Throws**: For synchronous failable operations
  ```swift
  func parseJSON() throws -> Model { }
  ```
- **No Silent Swallowing**: Always log or handle errors
  ```swift
  // Bad
  try? riskyOperation()

  // Good
  do {
      try riskyOperation()
  } catch {
      logger.error("Operation failed: \(error)")
  }
  ```

## Optional Handling
```swift
// Preferred: Optional binding
if let user = optionalUser {
    print(user.name)
}

// Guard for early exit
guard let user = optionalUser else { return }

// Nil coalescing for defaults
let name = user?.name ?? "Guest"

// Optional chaining
let count = user?.friends?.count
```

## Access Control
- **Internal by Default**: Use internal unless explicitly needed
- **Private Preferred**: Use private for implementation details
- **Public Sparingly**: Only expose what's necessary in frameworks
- **File-Private**: For types/methods shared within single file

## Code Formatting
- **Indentation**: 4 spaces (Xcode default)
- **Line Length**: 120 characters max
- **Braces**: Opening brace on same line
- **Vertical Spacing**: One blank line between methods
- **Trailing Commas**: Use in multi-line arrays/dictionaries

## Comments
- **What vs Why**: Code explains what, comments explain why
- **Doc Comments**: Use `///` for public APIs
  ```swift
  /// Fetches user profile from remote server.
  /// - Parameter id: Unique user identifier
  /// - Returns: User object or nil if not found
  func fetchUser(id: String) async -> User? { }
  ```
- **TODO/FIXME**: Use for actionable items
  ```swift
  // TODO: Add caching layer
  // FIXME: Handle race condition
  ```

## Performance
- **Lazy Properties**: For expensive computations
  ```swift
  lazy var expensiveCalculation: Int = {
      return complexComputation()
  }()
  ```
- **Value Types**: Leverage struct copy-on-write optimization
- **No Premature Optimization**: Profile first, optimize second
