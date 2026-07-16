# Protocol-Oriented Programming

## Protocol Basics

```swift
protocol Vehicle {
    var numberOfWheels: Int { get }
    var color: String { get set }

    func start()
    func stop()
}

struct Car: Vehicle {
    var numberOfWheels = 4
    var color: String

    func start() {
        print("Car starting...")
    }

    func stop() {
        print("Car stopping...")
    }
}
```

## Protocol Extensions (Default Implementations)

```swift
protocol Describable {
    var description: String { get }
}

extension Describable {
    var description: String {
        "Default description"
    }

    func printDescription() {
        print(description)
    }
}

struct Product: Describable {
    let name: String
    // Uses default description
}

struct CustomProduct: Describable {
    let name: String
    // Override default
    var description: String {
        "Custom: \(name)"
    }
}
```

## Protocol Composition

```swift
protocol Identifiable {
    var id: String { get }
}

protocol Timestamped {
    var createdAt: Date { get }
    var updatedAt: Date { get }
}

protocol Authorable {
    var authorID: String { get }
}

// Compose multiple protocols
typealias Entity = Identifiable & Timestamped

struct Post: Entity, Authorable {
    let id: String
    let createdAt: Date
    let updatedAt: Date
    let authorID: String
    let title: String
}

// Use composition in function
func logEntity<T: Entity>(_ entity: T) {
    print("ID: \(entity.id), Created: \(entity.createdAt)")
}
```

## Generic Constraints with Protocols

```swift
protocol Comparable {
    static func < (lhs: Self, rhs: Self) -> Bool
}

// Generic function with protocol constraint
func findMax<T: Comparable>(_ items: [T]) -> T? {
    items.max()
}

// Multiple constraints
func process<T: Codable & Identifiable>(_ item: T) {
    print("ID: \(item.id)")
    let encoded = try? JSONEncoder().encode(item)
}
```

## Associated Types

```swift
protocol Container {
    associatedtype Item
    var count: Int { get }
    mutating func append(_ item: Item)
    subscript(i: Int) -> Item { get }
}

struct Stack<T>: Container {
    typealias Item = T  // Can be inferred

    private var items: [T] = []

    var count: Int {
        items.count
    }

    mutating func append(_ item: T) {
        items.append(item)
    }

    subscript(i: Int) -> T {
        items[i]
    }
}

// Generic constraint with associated type
func duplicate<C: Container>(_ container: C) -> [C.Item] {
    var result: [C.Item] = []
    for i in 0..<container.count {
        result.append(container[i])
        result.append(container[i])
    }
    return result
}
```

## Protocol Inheritance

```swift
protocol Readable {
    func read() -> String
}

protocol Writable {
    mutating func write(_ content: String)
}

protocol ReadWritable: Readable, Writable {
    // Inherits from both
}

struct File: ReadWritable {
    private var content = ""

    func read() -> String {
        content
    }

    mutating func write(_ content: String) {
        self.content = content
    }
}
```

## Conditional Conformance

```swift
// Array conforms to Equatable only if Element is Equatable
extension Array: Equatable where Element: Equatable {
    static func == (lhs: Array, rhs: Array) -> Bool {
        guard lhs.count == rhs.count else { return false }
        return zip(lhs, rhs).allSatisfy { $0 == $1 }
    }
}

// Optional conforms to Encodable if Wrapped is Encodable
extension Optional: Encodable where Wrapped: Encodable {
    func encode(to encoder: Encoder) throws {
        var container = encoder.singleValueContainer()
        switch self {
        case .some(let value):
            try value.encode(to: encoder)
        case .none:
            try container.encodeNil()
        }
    }
}
```

## Protocol Witnesses (Type Erasure)

```swift
protocol DataSource {
    associatedtype Item
    func fetchItems() async throws -> [Item]
}

// Type-erased wrapper
struct AnyDataSource<T>: DataSource {
    typealias Item = T

    private let _fetchItems: () async throws -> [T]

    init<DS: DataSource>(_ dataSource: DS) where DS.Item == T {
        _fetchItems = dataSource.fetchItems
    }

    func fetchItems() async throws -> [T] {
        try await _fetchItems()
    }
}

// Usage
struct UserDataSource: DataSource {
    func fetchItems() async throws -> [User] {
        // Implementation
    }
}

let userSource = UserDataSource()
let anySource = AnyDataSource(userSource)  // Type-erased
```

## Protocol as Existential Type

```swift
protocol Drawable {
    func draw()
}

struct Circle: Drawable {
    func draw() { print("Drawing circle") }
}

struct Square: Drawable {
    func draw() { print("Drawing square") }
}

// Array of protocol types
var shapes: [Drawable] = [Circle(), Square()]
shapes.forEach { $0.draw() }

// With associated type, need type erasure
protocol Collection {
    associatedtype Element
}

// Can't do: var collections: [Collection] ❌
// Need: var collections: [AnyCollection<Int>] ✅
```

## Protocol-Oriented Dependency Injection

```swift
protocol NetworkService {
    func request(_ endpoint: String) async throws -> Data
}

protocol StorageService {
    func save(_ data: Data, key: String) throws
    func load(key: String) throws -> Data
}

struct UserRepository {
    private let network: NetworkService
    private let storage: StorageService

    init(network: NetworkService, storage: StorageService) {
        self.network = network
        self.storage = storage
    }

    func getUser(id: String) async throws -> User {
        let data = try await network.request("/users/\(id)")
        try storage.save(data, key: "user_\(id)")
        return try JSONDecoder().decode(User.self, from: data)
    }
}

// Production
let repository = UserRepository(
    network: URLSessionNetworkService(),
    storage: FileStorageService()
)

// Testing
let repository = UserRepository(
    network: MockNetworkService(),
    storage: InMemoryStorageService()
)
```

## Best Practices

1. **Start with protocols**, not classes
2. **Use protocol extensions** for shared behavior
3. **Compose protocols** instead of deep inheritance
4. **Leverage associated types** for generic protocols
5. **Type erase** when needed (AnyPublisher, AnyView)
6. **Constrain generics** with where clauses
7. **Prefer value types** (structs) conforming to protocols
