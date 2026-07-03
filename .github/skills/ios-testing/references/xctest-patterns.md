# XCTest Patterns

## Test Class Structure

```swift
import XCTest
@testable import MyApp

class UserServiceTests: XCTestCase {
    var sut: UserService!
    var mockAPIClient: MockAPIClient!
    var mockCache: MockCache!

    override func setUp() {
        super.setUp()
        mockAPIClient = MockAPIClient()
        mockCache = MockCache()
        sut = UserService(apiClient: mockAPIClient, cache: mockCache)
    }

    override func tearDown() {
        sut = nil
        mockAPIClient = nil
        mockCache = nil
        super.tearDown()
    }

    // Tests...
}
```

## Async Testing (Modern Swift)

```swift
func testFetchUserAsync() async throws {
    // Given
    let expectedUser = User(id: "123", name: "John")
    mockAPIClient.userToReturn = expectedUser

    // When
    let user = try await sut.fetchUser(id: "123")

    // Then
    XCTAssertEqual(user.id, expectedUser.id)
    XCTAssertEqual(user.name, expectedUser.name)
}
```

## Async Testing (Legacy with Expectations)

```swift
func testFetchUserWithExpectation() {
    // Given
    let expectation = XCTestExpectation(description: "Fetch user")
    let expectedUser = User(id: "123", name: "John")
    mockAPIClient.userToReturn = expectedUser

    // When
    sut.fetchUser(id: "123") { result in
        // Then
        switch result {
        case .success(let user):
            XCTAssertEqual(user.id, expectedUser.id)
        case .failure:
            XCTFail("Expected success")
        }
        expectation.fulfill()
    }

    wait(for: [expectation], timeout: 5.0)
}
```

## Testing Publishers (Combine)

```swift
import Combine

func testUserPublisher() {
    // Given
    let expectation = XCTestExpectation(description: "Receive user")
    var cancellables = Set<AnyCancellable>()
    let expectedUser = User(id: "123", name: "John")
    mockAPIClient.userToReturn = expectedUser

    // When
    sut.userPublisher(id: "123")
        .sink { completion in
            if case .failure = completion {
                XCTFail("Expected success")
            }
        } receiveValue: { user in
            // Then
            XCTAssertEqual(user.id, expectedUser.id)
            expectation.fulfill()
        }
        .store(in: &cancellables)

    wait(for: [expectation], timeout: 5.0)
}
```

## Error Testing

```swift
func testFetchUserNetworkError() async {
    // Given
    mockAPIClient.errorToThrow = NetworkError.serverError

    // When/Then
    do {
        _ = try await sut.fetchUser(id: "123")
        XCTFail("Expected error to be thrown")
    } catch let error as NetworkError {
        XCTAssertEqual(error, .serverError)
    } catch {
        XCTFail("Expected NetworkError")
    }
}
```

## Performance Testing

```swift
func testFetchUserPerformance() {
    measure {
        // Code to measure
        let user = sut.fetchUserSync(id: "123")
        XCTAssertNotNil(user)
    }
}

func testFetchUserMetrics() {
    let options = XCTMeasureOptions()
    options.iterationCount = 10

    measure(metrics: [XCTClockMetric(), XCTMemoryMetric()], options: options) {
        _ = sut.fetchUserSync(id: "123")
    }
}
```

## Parameterized Tests

```swift
func testEmailValidation() {
    let testCases: [(email: String, isValid: Bool)] = [
        ("valid@example.com", true),
        ("invalid.email", false),
        ("@example.com", false),
        ("user@domain.co.uk", true),
        ("", false)
    ]

    for testCase in testCases {
        let result = sut.isValidEmail(testCase.email)
        XCTAssertEqual(result, testCase.isValid, "Failed for email: \(testCase.email)")
    }
}
```

## Throwing Tests

```swift
func testParseValidJSON() throws {
    let jsonData = """
    {"id": "123", "name": "John"}
    """.data(using: .utf8)!

    let user = try sut.parseUser(from: jsonData)
    XCTAssertEqual(user.id, "123")
}
```

## Test Lifecycle

```swift
class MyTests: XCTestCase {
    override class func setUp() {
        // Called once before all tests in class
        super.setUp()
        print("Class setup")
    }

    override func setUpWithError() throws {
        // Called before each test
        try super.setUpWithError()
        print("Test setup")
    }

    override func tearDownWithError() throws {
        // Called after each test
        print("Test teardown")
        try super.tearDownWithError()
    }

    override class func tearDown() {
        // Called once after all tests in class
        print("Class teardown")
        super.tearDown()
    }
}
```

## Assertions Reference

```swift
XCTAssertEqual(a, b)                    // a == b
XCTAssertNotEqual(a, b)                 // a != b
XCTAssertTrue(condition)                // condition is true
XCTAssertFalse(condition)               // condition is false
XCTAssertNil(value)                     // value is nil
XCTAssertNotNil(value)                  // value is not nil
XCTAssertThrowsError(try expression)    // expression throws error
XCTAssertNoThrow(try expression)        // expression doesn't throw
XCTAssertGreaterThan(a, b)              // a > b
XCTAssertLessThan(a, b)                 // a < b
XCTFail("Custom message")               // Force failure
```
