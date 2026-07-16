# Crash Log Analysis

## Getting Crash Logs

### From Device (Xcode)
1. Xcode → Window → Devices and Simulators
2. Select device
3. View Device Logs
4. Export selected logs

### From Mac
```bash
# User crash logs
~/Library/Logs/DiagnosticReports/

# System crash logs
/Library/Logs/DiagnosticReports/
```

### From TestFlight/App Store
1. App Store Connect → My Apps → App → TestFlight/Activity
2. Version → Crashes
3. Download crash logs

## Crash Log Structure

```
Incident Identifier: 12345678-1234-1234-1234-123456789012
CrashReporter Key:   abcdef1234567890
Hardware Model:      iPhone14,2
Process:             MyApp [12345]
Path:                /var/containers/Bundle/Application/.../MyApp.app/MyApp
Identifier:          com.example.myapp
Version:             1.0.0 (42)
Code Type:           ARM-64
Parent Process:      launchd [1]

Date/Time:           2026-01-31 12:34:56.789 +0000
OS Version:          iOS 17.2 (21C5021b)
Report Version:      104

Exception Type:      EXC_BAD_ACCESS (SIGSEGV)
Exception Subtype:   KERN_INVALID_ADDRESS at 0x0000000000000010
Termination Signal:  Segmentation fault: 11

Thread 0 Crashed:
0   MyApp                  0x0000000102a3c4d0 UserViewModel.fetchUser() + 42 (UserViewModel.swift:15)
1   MyApp                  0x0000000102a3c5e8 UserViewController.viewDidLoad() + 123 (UserViewController.swift:28)
2   UIKitCore              0x00000001a3b4c890 -[UIViewController loadViewIfRequired] + 456
...
```

## Symbolication

### Automatic (Xcode)
1. Ensure dSYM files are in Xcode Archives
2. Drag unsymbolicated crash log to Devices window
3. Xcode automatically symbolicates

### Manual Symbolication
```bash
# Using symbolicatecrash
export DEVELOPER_DIR="/Applications/Xcode.app/Contents/Developer"

symbolicatecrash crash.log MyApp.app.dSYM > symbolicated.crash
```

### Using atos
```bash
# Symbolicate single address
atos -arch arm64 -o MyApp.app.dSYM/Contents/Resources/DWARF/MyApp -l 0x0000000102a3c000 0x0000000102a3c4d0

# Output: UserViewModel.fetchUser() (in MyApp) (UserViewModel.swift:15)
```

### Find dSYM UUID
```bash
# Get dSYM UUID
dwarfdump --uuid MyApp.app.dSYM

# Get binary UUID
dwarfdump --uuid MyApp.app/MyApp

# UUIDs must match for symbolication
```

## Common Exception Types

### 1. EXC_BAD_ACCESS (SIGSEGV)
**Cause:** Accessing invalid memory

**Example:**
```
Exception Type: EXC_BAD_ACCESS (SIGSEGV)
Exception Subtype: KERN_INVALID_ADDRESS at 0x0000000000000000
```

**Common Scenarios:**
```swift
// Nil pointer dereference
var user: User? = nil
print(user!.name)  // Crash

// Dangling pointer (rare in Swift, common in C/Obj-C)
// Accessing deallocated object
```

**Fix:**
```swift
// Optional unwrapping
if let user = user {
    print(user.name)
}

// Guard
guard let user = user else { return }
```

### 2. EXC_BAD_INSTRUCTION (SIGILL)
**Cause:** Force unwrap nil, index out of bounds

**Example:**
```
Exception Type: EXC_BAD_INSTRUCTION (SIGILL)
Thread 0 Crashed:
0 MyApp  UserViewModel.swift:15  let name = user!.name
```

**Fix:**
```swift
// Before
let name = user!.name

// After
guard let name = user?.name else { return }
```

### 3. EXC_BREAKPOINT (SIGTRAP)
**Cause:** Assertion failures, precondition, fatalError

**Example:**
```swift
precondition(users.count > 0, "Users array must not be empty")
```

**Stack trace:**
```
Thread 0 Crashed:
0 libswiftCore.dylib  _assertionFailure(_:_:file:line:flags:) + 123
1 MyApp  UserViewModel.swift:20  precondition(users.count > 0)
```

### 4. SIGABRT
**Cause:** Uncaught exception, assertion

**Example:**
```
*** Terminating app due to uncaught exception 'NSInvalidArgumentException'
reason: '-[__NSArray0 objectAtIndex:]: index 5 beyond bounds for empty array'
```

**Fix:**
```swift
// Check bounds
if index < array.count {
    let item = array[index]
}
```

### 5. Watchdog Timeout
**Cause:** Main thread blocked too long

**Example:**
```
Exception Type: EXC_CRASH (SIGKILL)
Exception Codes: 0x0000000000000000, 0x0000000000000000
Termination Reason: Namespace SPRINGBOARD, Code 0x8badf00d (watchdog timeout)
```

**0x8badf00d = "ate bad food" (blocked main thread)**

**Fix:**
```swift
// Before: Blocking main thread
func viewDidLoad() {
    super.viewDidLoad()
    let users = fetchUsersSync()  // 5 seconds - TIMEOUT
}

// After: Async work
func viewDidLoad() {
    super.viewDidLoad()
    Task {
        let users = await fetchUsers()
    }
}
```

## Analyzing Stack Traces

### Reading Stack Trace
```
Thread 0 Crashed:
0   MyApp           0x102a3c4d0 UserViewModel.fetchUser() + 42 (UserViewModel.swift:15)
1   MyApp           0x102a3c5e8 closure #1 in UserViewController.viewDidLoad() (UserViewController.swift:28)
2   MyApp           0x102a3c890 thunk for @escaping @callee_guaranteed () -> () + 16
```

**Reading from bottom to top:**
- Frame 2: Async closure invocation
- Frame 1: viewDidLoad setup ← **Start here**
- Frame 0: Crash location ← **Problem**

### Identifying Root Cause
```swift
// UserViewController.swift:28
override func viewDidLoad() {
    super.viewDidLoad()
    viewModel.fetchUser()  // Line 28 - called from here
}

// UserViewModel.swift:15
func fetchUser() {
    let user = users.first!  // Line 15 - CRASH (array empty)
}
```

## Crash Analytics Services

### Firebase Crashlytics
```swift
import FirebaseCrashlytics

// Log custom keys
Crashlytics.crashlytics().setCustomValue("123", forKey: "user_id")

// Log events
Crashlytics.crashlytics().log("User tapped checkout button")

// Record non-fatal
Crashlytics.crashlytics().record(error: error)
```

### Sentry
```swift
import Sentry

SentrySDK.start { options in
    options.dsn = "https://..."
    options.tracesSampleRate = 1.0
}

// Add breadcrumbs
SentrySDK.addBreadcrumb(Breadcrumb(level: .info, category: "user_action"))
```

## Best Practices

1. **Keep dSYMs**: Archive after every release
2. **Upload dSYMs**: To crash reporting service
3. **Version tracking**: Match crash logs to exact build
4. **Symbolicate immediately**: Don't wait for production crashes
5. **Add logging**: Use os_log for context
6. **Test on device**: Simulator doesn't catch all crashes
7. **Monitor metrics**: Track crash-free rate (>99%)

## Prevention

```swift
// Add defensive checks
guard !users.isEmpty else {
    logger.error("Users array unexpectedly empty")
    return
}

// Use Result instead of force unwrap
func fetchUser() -> Result<User, Error> {
    // Implementation
}

// Add assertions in debug
assert(userId != nil, "User ID should never be nil here")
```
