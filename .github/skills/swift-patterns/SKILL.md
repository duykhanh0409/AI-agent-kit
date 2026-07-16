---
name: swift-patterns
description: Swift design patterns - protocol-oriented, functional, error handling
version: 1.0.0
languages: [swift]
platforms: [ios, macos]
tags: [swift, patterns, protocols, functional, error-handling]
---

# Swift Patterns Skill

Modern Swift design patterns and best practices.

## Core Principles

1. **Prefer structs over classes** (value types)
2. **Protocol-oriented programming** over inheritance
3. **Composition over inheritance**
4. **Enums for state** representation
5. **Avoid force unwrapping** (!), use guard/if let
6. **Immutability** by default (let > var)

## Protocol-Oriented Programming

```swift
// Protocol with default implementation
protocol Identifiable {
    var id: String { get }
}

extension Identifiable {
    func isEqual(to other: Self) -> Bool {
        self.id == other.id
    }
}

// Composition
protocol Nameable {
    var name: String { get }
}

struct User: Identifiable, Nameable {
    let id: String
    let name: String
}
```

## Functional Patterns

```swift
// Map, filter, reduce
let numbers = [1, 2, 3, 4, 5]
let doubled = numbers.map { $0 * 2 }
let evens = numbers.filter { $0 % 2 == 0 }
let sum = numbers.reduce(0, +)

// Higher-order functions
func transform<T, U>(_ value: T, using transformer: (T) -> U) -> U {
    transformer(value)
}
```

## Error Handling

```swift
// Result type
func fetchUser(id: String) -> Result<User, Error> {
    // Implementation
}

// Async throws
func fetchUser(id: String) async throws -> User {
    // Implementation
}

// Custom errors
enum UserError: Error {
    case notFound
    case invalidID
    case networkFailure(Error)
}
```

## State Management

```swift
enum LoadingState<T> {
    case idle
    case loading
    case loaded(T)
    case failed(Error)
}

@Published var state: LoadingState<[User]> = .idle
```

## Reference Files

- `references/protocol-oriented-programming.md` - POP deep dive
- `references/functional-swift.md` - Functional programming
- `references/error-handling-patterns.md` - Error strategies
