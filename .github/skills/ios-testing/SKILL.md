---
name: ios-testing
description: iOS testing strategies with XCTest, XCUITest, mocking, and code coverage
version: 1.0.0
languages: [swift]
platforms: [ios]
tags: [testing, xctest, xcuitest, unit-test, ui-test, mocking]
---

# iOS Testing Skill

Comprehensive testing strategies for iOS applications.

## Test Types

| Type | Framework | Purpose | Speed |
|------|-----------|---------|-------|
| Unit | XCTest | Business logic, ViewModels | Fast |
| Integration | XCTest | Repository, API, database | Medium |
| UI | XCUITest | User flows, screens | Slow |
| Snapshot | Third-party | Visual regression | Medium |

## Quick Start

### Unit Test
```swift
import XCTest
@testable import MyApp

class UserViewModelTests: XCTestCase {
    var sut: UserViewModel!
    var mockRepository: MockUserRepository!

    override func setUp() {
        mockRepository = MockUserRepository()
        sut = UserViewModel(repository: mockRepository)
    }

    func testFetchUsersSuccess() async {
        mockRepository.usersToReturn = [User(id: "1", name: "John")]
        await sut.fetchUsers()
        XCTAssertEqual(sut.users.count, 1)
    }
}
```

### UI Test
```swift
class LoginUITests: XCTestCase {
    func testLoginFlow() {
        let app = XCUIApplication()
        app.launch()

        app.textFields["emailField"].tap()
        app.textFields["emailField"].typeText("test@example.com")
        app.secureTextFields["passwordField"].typeText("password123")
        app.buttons["loginButton"].tap()

        XCTAssertTrue(app.staticTexts["welcomeLabel"].waitForExistence(timeout: 5))
    }
}
```

## Running Tests

```bash
# All tests
xcodebuild test -workspace MyApp.xcworkspace -scheme MyApp -destination 'platform=iOS Simulator,name=iPhone 15'

# Specific test
xcodebuild test -only-testing:MyAppTests/UserViewModelTests/testFetchUsersSuccess

# Skip test
xcodebuild test -skip-testing:MyAppUITests

# Coverage
xcodebuild test -enableCodeCoverage YES
```

## Best Practices

1. **AAA Pattern**: Arrange, Act, Assert
2. **One assertion per test** (when possible)
3. **Use async/await** for modern Swift
4. **Mock external dependencies** (network, database)
5. **Test edge cases** (empty, nil, error states)

## Reference Files

- `references/xctest-patterns.md` - Unit testing patterns
- `references/ui-testing-best-practices.md` - XCUITest strategies
- `references/mocking-strategies.md` - Dependency injection and mocks
