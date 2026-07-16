# UI Testing Best Practices

## XCUITest Setup

```swift
import XCTest

class LoginUITests: XCTestCase {
    var app: XCUIApplication!

    override func setUpWithError() throws {
        continueAfterFailure = false
        app = XCUIApplication()
        app.launchArguments = ["UI-Testing"]
        app.launch()
    }

    override func tearDownWithError() throws {
        app = nil
    }
}
```

## Accessibility Identifiers

**SwiftUI:**
```swift
struct LoginView: View {
    var body: some View {
        VStack {
            TextField("Email", text: $email)
                .accessibilityIdentifier("emailField")

            SecureField("Password", text: $password)
                .accessibilityIdentifier("passwordField")

            Button("Login") { login() }
                .accessibilityIdentifier("loginButton")
        }
    }
}
```

**UIKit:**
```swift
class LoginViewController: UIViewController {
    override func viewDidLoad() {
        super.viewDidLoad()
        emailTextField.accessibilityIdentifier = "emailField"
        passwordTextField.accessibilityIdentifier = "passwordField"
        loginButton.accessibilityIdentifier = "loginButton"
    }
}
```

**UI Test:**
```swift
func testLogin() {
    let emailField = app.textFields["emailField"]
    let passwordField = app.secureTextFields["passwordField"]
    let loginButton = app.buttons["loginButton"]

    emailField.tap()
    emailField.typeText("test@example.com")

    passwordField.tap()
    passwordField.typeText("password123")

    loginButton.tap()

    XCTAssertTrue(app.staticTexts["welcomeLabel"].waitForExistence(timeout: 5))
}
```

## Page Object Pattern

```swift
class LoginPage {
    let app: XCUIApplication

    init(app: XCUIApplication) {
        self.app = app
    }

    // Elements
    var emailField: XCUIElement {
        app.textFields["emailField"]
    }

    var passwordField: XCUIElement {
        app.secureTextFields["passwordField"]
    }

    var loginButton: XCUIElement {
        app.buttons["loginButton"]
    }

    var errorLabel: XCUIElement {
        app.staticTexts["errorLabel"]
    }

    // Actions
    func enterEmail(_ email: String) {
        emailField.tap()
        emailField.typeText(email)
    }

    func enterPassword(_ password: String) {
        passwordField.tap()
        passwordField.typeText(password)
    }

    func tapLogin() {
        loginButton.tap()
    }

    func login(email: String, password: String) {
        enterEmail(email)
        enterPassword(password)
        tapLogin()
    }

    // Verifications
    func isDisplayed() -> Bool {
        loginButton.exists
    }

    func waitForErrorMessage(timeout: TimeInterval = 3) -> Bool {
        errorLabel.waitForExistence(timeout: timeout)
    }
}

// Usage in test
func testLoginWithPageObject() {
    let loginPage = LoginPage(app: app)

    loginPage.login(email: "test@example.com", password: "password123")

    let homePage = HomePage(app: app)
    XCTAssertTrue(homePage.isDisplayed())
}
```

## Waiting for Elements

```swift
// Wait for existence
let label = app.staticTexts["welcomeLabel"]
XCTAssertTrue(label.waitForExistence(timeout: 5))

// Wait for non-existence
XCTAssertTrue(app.activityIndicators["loadingSpinner"].waitForNonExistence(timeout: 10))

// Custom expectation
let predicate = NSPredicate(format: "exists == true")
let expectation = XCTNSPredicateExpectation(predicate: predicate, object: label)
wait(for: [expectation], timeout: 5)
```

## Handling Alerts and Sheets

```swift
func testDeleteConfirmation() {
    app.buttons["deleteButton"].tap()

    let alert = app.alerts["Delete Item"]
    XCTAssertTrue(alert.waitForExistence(timeout: 2))

    alert.buttons["Confirm"].tap()

    XCTAssertTrue(alert.waitForNonExistence(timeout: 2))
}

// System alerts (e.g., permissions)
addUIInterruptionMonitor(withDescription: "Location Permission") { alert in
    if alert.buttons["Allow While Using App"].exists {
        alert.buttons["Allow While Using App"].tap()
        return true
    }
    return false
}
app.tap() // Trigger the monitor
```

## Scrolling and Swiping

```swift
func testScrollToElement() {
    let table = app.tables.firstMatch
    let cell = table.cells["bottomCell"]

    // Scroll until visible
    while !cell.isHittable {
        table.swipeUp()
    }

    cell.tap()
}

// Swipe actions
app.cells["itemCell"].swipeLeft()
app.buttons["Delete"].tap()
```

## Testing Text Input

```swift
func testTextFieldInput() {
    let textField = app.textFields["searchField"]

    textField.tap()
    textField.typeText("Test query")

    XCTAssertEqual(textField.value as? String, "Test query")

    // Clear and re-enter
    textField.tap()
    textField.buttons["Clear text"].tap()
    textField.typeText("New query")
}
```

## Launch Arguments and Environment

```swift
override func setUpWithError() throws {
    app = XCUIApplication()

    // Disable animations
    app.launchArguments = ["UI-Testing", "-UIAnimationDragCoefficient", "100"]

    // Mock data
    app.launchEnvironment = [
        "MOCK_USER_ID": "123",
        "API_BASE_URL": "http://localhost:8080"
    ]

    app.launch()
}
```

**In App:**
```swift
if ProcessInfo.processInfo.arguments.contains("UI-Testing") {
    // Use mock data
    UserDefaults.standard.set(true, forKey: "isTesting")
}

if let mockUserID = ProcessInfo.processInfo.environment["MOCK_USER_ID"] {
    currentUser = User(id: mockUserID)
}
```

## Screenshots

```swift
func testLoginFlow() {
    let screenshot = app.screenshot()
    let attachment = XCTAttachment(screenshot: screenshot)
    attachment.lifetime = .keepAlways
    add(attachment)

    // Or at specific point
    app.buttons["loginButton"].tap()
    takeScreenshot(named: "AfterLogin")
}

func takeScreenshot(named name: String) {
    let screenshot = XCUIScreen.main.screenshot()
    let attachment = XCTAttachment(screenshot: screenshot)
    attachment.name = name
    attachment.lifetime = .keepAlways
    add(attachment)
}
```

## Best Practices

1. **Use accessibility identifiers** over hardcoded strings
2. **Implement Page Object pattern** for maintainability
3. **Add explicit waits** instead of sleep()
4. **Disable animations** in UI tests for speed
5. **Use launch arguments** to control app state
6. **Keep tests independent** - each should run in isolation
7. **Test happy paths first**, then edge cases
