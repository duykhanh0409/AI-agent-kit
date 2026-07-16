# Functional Swift

## Map, Filter, Reduce

### Map
```swift
// Transform each element
let numbers = [1, 2, 3, 4, 5]
let doubled = numbers.map { $0 * 2 }  // [2, 4, 6, 8, 10]

// Transform to different type
let strings = numbers.map { String($0) }  // ["1", "2", "3", "4", "5"]

// CompactMap (filter out nils)
let strings = ["1", "2", "abc", "4"]
let numbers = strings.compactMap { Int($0) }  // [1, 2, 4]

// FlatMap (flatten nested collections)
let nested = [[1, 2], [3, 4], [5]]
let flattened = nested.flatMap { $0 }  // [1, 2, 3, 4, 5]
```

### Filter
```swift
// Keep elements matching predicate
let numbers = [1, 2, 3, 4, 5]
let evens = numbers.filter { $0 % 2 == 0 }  // [2, 4]

// Multiple filters (chain)
let result = numbers
    .filter { $0 > 2 }
    .filter { $0 % 2 == 0 }  // [4]
```

### Reduce
```swift
// Combine elements into single value
let numbers = [1, 2, 3, 4, 5]
let sum = numbers.reduce(0, +)  // 15
let product = numbers.reduce(1, *)  // 120

// Custom accumulation
let concatenated = numbers.reduce("") { result, num in
    result + String(num)
}  // "12345"

// Into (reduce into mutable result)
let dict = numbers.reduce(into: [:]) { result, num in
    result[num] = num * 2
}  // [1: 2, 2: 4, 3: 6, 4: 8, 5: 10]
```

## Higher-Order Functions

```swift
// Function taking function as parameter
func transform<T, U>(_ value: T, using transformer: (T) -> U) -> U {
    transformer(value)
}

let doubled = transform(5, using: { $0 * 2 })  // 10

// Function returning function
func makeMultiplier(factor: Int) -> (Int) -> Int {
    return { value in value * factor }
}

let triple = makeMultiplier(factor: 3)
triple(5)  // 15
```

## Immutability

```swift
// Prefer let over var
let users = [User(name: "Alice"), User(name: "Bob")]

// Transform without mutation
let updatedUsers = users.map { user in
    User(name: user.name.uppercased())
}

// Instead of
// var mutableUsers = users
// for i in 0..<mutableUsers.count {
//     mutableUsers[i].name = mutableUsers[i].name.uppercased()
// }
```

## Pure Functions

```swift
// Pure: same input → same output, no side effects
func add(_ a: Int, _ b: Int) -> Int {
    a + b
}

// Impure: depends on external state
var counter = 0
func incrementCounter() -> Int {
    counter += 1
    return counter
}

// Pure alternative
func increment(_ value: Int) -> Int {
    value + 1
}
```

## Function Composition

```swift
// Compose functions
func compose<A, B, C>(_ f: @escaping (B) -> C, _ g: @escaping (A) -> B) -> (A) -> C {
    return { a in f(g(a)) }
}

let double = { (x: Int) in x * 2 }
let addFive = { (x: Int) in x + 5 }

let doubleAndAddFive = compose(addFive, double)
doubleAndAddFive(3)  // (3 * 2) + 5 = 11
```

## Currying

```swift
// Curried function (takes arguments one at a time)
func add(_ a: Int) -> (Int) -> Int {
    return { b in a + b }
}

let addFive = add(5)
addFive(3)  // 8

// Practical example
func greet(_ greeting: String) -> (String) -> String {
    return { name in "\(greeting), \(name)!" }
}

let sayHello = greet("Hello")
sayHello("Alice")  // "Hello, Alice!"

let sayHi = greet("Hi")
sayHi("Bob")  // "Hi, Bob!"
```

## Pattern Matching

```swift
enum Result<T, E: Error> {
    case success(T)
    case failure(E)
}

// Pattern match in switch
let result: Result<String, Error> = .success("Data")
switch result {
case .success(let value):
    print(value)
case .failure(let error):
    print(error)
}

// Pattern match in if case
if case .success(let value) = result {
    print(value)
}

// Guard case
guard case .success(let value) = result else { return }
```

## Monads (Optional, Result)

### Optional as Monad
```swift
// Map
let optionalNumber: Int? = 5
let doubled = optionalNumber.map { $0 * 2 }  // Optional(10)

// FlatMap (prevents Optional<Optional<T>>)
let optionalString: String? = "5"
let parsed = optionalString.flatMap { Int($0) }  // Optional(5)
```

### Result as Monad
```swift
let result: Result<Int, Error> = .success(5)

// Map
let doubled = result.map { $0 * 2 }  // Result.success(10)

// FlatMap
let validated = result.flatMap { value in
    value > 0 ? .success(value) : .failure(ValidationError.invalid)
}
```

## Lazy Evaluation

```swift
// Lazy sequences (compute on demand)
let numbers = 1...1000
let lazy = numbers.lazy
    .filter { $0 % 2 == 0 }
    .map { $0 * 2 }

// Not computed yet!

let first = lazy.first  // Computes only first matching element
```

## Memoization

```swift
func memoize<Input: Hashable, Output>(_ function: @escaping (Input) -> Output) -> (Input) -> Output {
    var cache = [Input: Output]()

    return { input in
        if let cached = cache[input] {
            return cached
        }

        let result = function(input)
        cache[input] = result
        return result
    }
}

// Expensive function
func fibonacci(_ n: Int) -> Int {
    n <= 1 ? n : fibonacci(n - 1) + fibonacci(n - 2)
}

let memoizedFib = memoize(fibonacci)
memoizedFib(40)  // Fast on subsequent calls
```

## Functional Error Handling

```swift
// Result type for railway-oriented programming
extension Result {
    func flatMap<NewSuccess>(_ transform: (Success) -> Result<NewSuccess, Failure>) -> Result<NewSuccess, Failure> {
        switch self {
        case .success(let value):
            return transform(value)
        case .failure(let error):
            return .failure(error)
        }
    }
}

// Chain operations
func fetchUser(id: String) -> Result<User, Error> { /* ... */ }
func validateUser(_ user: User) -> Result<User, Error> { /* ... */ }
func saveUser(_ user: User) -> Result<Void, Error> { /* ... */ }

let result = fetchUser(id: "123")
    .flatMap(validateUser)
    .flatMap(saveUser)
```

## Combine Framework (Functional Reactive)

```swift
import Combine

// Publishers as functional streams
let numbers = [1, 2, 3, 4, 5].publisher

numbers
    .filter { $0 % 2 == 0 }
    .map { $0 * 2 }
    .sink { print($0) }  // 4, 8
```

## Best Practices

1. **Prefer map/filter/reduce** over imperative loops
2. **Use immutable data structures** (let, structs)
3. **Write pure functions** when possible
4. **Leverage type inference** for cleaner code
5. **Chain operations** for readability
6. **Avoid side effects** in transformations
7. **Use lazy evaluation** for performance
8. **Embrace Result type** for error handling
