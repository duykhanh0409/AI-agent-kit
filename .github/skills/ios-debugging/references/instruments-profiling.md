# Instruments Profiling

## Launching Instruments

**From Xcode:**
- Product → Profile (⌘I)
- Choose template → Profile

**From command line:**
```bash
# List available templates
instruments -s

# Profile with template
instruments -t "Time Profiler" MyApp.app
```

## Time Profiler

**Purpose:** Find CPU-intensive code

**Workflow:**
1. Launch Time Profiler template
2. Record profile while using app
3. Stop recording
4. Analyze call tree

**Key Areas:**
- **Call Tree**: Top-down function calls
- **Heaviest Stack Trace**: Functions consuming most CPU
- **Charge**: CPU time in milliseconds

**Display Settings:**
- ✓ Hide System Libraries (focus on your code)
- ✓ Invert Call Tree (see leaf functions first)
- ✓ Flatten Recursion

**Example Analysis:**
```
95% of CPU time in:
  UserListView.body
    → UserRow.body (85%)
      → ImageLoader.load (70%)  ← Problem area
```

**Fix:**
```swift
// Before: Loading on main thread
func loadImage() {
    let data = try! Data(contentsOf: url)  // Blocks UI
    image = UIImage(data: data)
}

// After: Async loading
func loadImage() async {
    image = try? await ImageCache.shared.load(url: url)
}
```

## Allocations

**Purpose:** Track memory usage and allocations

**Key Metrics:**
- **Persistent Bytes**: Memory not deallocated
- **# Persistent**: Object count
- **Transient Bytes**: Temporary allocations

**Finding Memory Growth:**
1. Take generation snapshot (Mark Generation)
2. Perform action (scroll, navigate)
3. Take another snapshot
4. Compare growth between generations

**Example:**
```
Generation A → B: +15 MB
  UIImage: +10 MB (200 instances)  ← Investigate
```

**Fix:**
```swift
// Before: Not releasing images
var imageCache: [URL: UIImage] = [:]

// After: Use NSCache (auto-evicts)
let imageCache = NSCache<NSURL, UIImage>()
imageCache.countLimit = 100
```

## Leaks

**Purpose:** Detect memory leaks

**How it Works:**
- Periodically scans for unreachable objects
- Red bar = leak detected

**Common Leaks:**

### 1. Retain Cycle
```swift
// Leak
class ViewController: UIViewController {
    var closure: (() -> Void)?

    func setupClosure() {
        closure = {
            self.view.backgroundColor = .red  // Strong reference
        }
    }
}

// Fix
closure = { [weak self] in
    self?.view.backgroundColor = .red
}
```

### 2. Delegate Cycle
```swift
// Leak
protocol MyDelegate {
    func didComplete()
}

class Manager {
    var delegate: MyDelegate?  // Should be weak
}

// Fix
weak var delegate: MyDelegate?
```

### 3. Timer Cycle
```swift
// Leak
class ViewController: UIViewController {
    var timer: Timer?

    func startTimer() {
        timer = Timer.scheduledTimer(withTimeInterval: 1.0, repeats: true) { _ in
            self.updateUI()  // Retains self
        }
    }
}

// Fix
timer = Timer.scheduledTimer(withTimeInterval: 1.0, repeats: true) { [weak self] _ in
    self?.updateUI()
}

deinit {
    timer?.invalidate()
}
```

## Network

**Purpose:** Monitor HTTP requests

**Metrics:**
- Requests per second
- Bytes sent/received
- Connection duration

**Identifying Issues:**
```
Problem: 50 requests to same endpoint
Fix: Implement request deduplication

Problem: Downloading 10 MB image
Fix: Use thumbnail endpoint

Problem: No caching (304 responses)
Fix: Enable URLCache
```

**Enable URLCache:**
```swift
let config = URLSessionConfiguration.default
config.urlCache = URLCache(
    memoryCapacity: 50_000_000,    // 50 MB
    diskCapacity: 100_000_000       // 100 MB
)
config.requestCachePolicy = .returnCacheDataElseLoad
let session = URLSession(configuration: config)
```

## Core Data

**Purpose:** Profile fetch requests and faults

**Metrics:**
- Fetch count
- Fault count (lazy loading)
- Save duration

**Optimizations:**

### 1. Batch Fetching
```swift
// Before: N+1 problem
let users = try context.fetch(userRequest)
for user in users {
    print(user.posts.count)  // Separate fetch per user
}

// After: Prefetch relationship
userRequest.relationshipKeyPathsForPrefetching = ["posts"]
let users = try context.fetch(userRequest)
```

### 2. Fault Limit
```swift
fetchRequest.fetchBatchSize = 20
fetchRequest.returnsObjectsAsFaults = false
```

### 3. Fetch Limits
```swift
fetchRequest.fetchLimit = 50
fetchRequest.fetchOffset = 0
```

## SwiftUI View Body Profiling

**Custom Instrument:**
```swift
import OSLog

let logger = Logger(subsystem: "com.myapp", category: "ViewProfiling")

struct UserListView: View {
    var body: some View {
        logger.trace("UserListView.body rendered")
        return List(users) { user in
            UserRow(user: user)
        }
    }
}
```

**os_signpost for intervals:**
```swift
let log = OSLog(subsystem: "com.myapp", category: .pointsOfInterest)

os_signpost(.begin, log: log, name: "FetchUsers")
await fetchUsers()
os_signpost(.end, log: log, name: "FetchUsers")
```

## Export and Share

**Export trace:**
- File → Save (⌘S)
- Share `.trace` file

**Automation:**
```bash
# Record 30 seconds
instruments -t "Time Profiler" -D output.trace -l 30000 MyApp.app

# Open in Instruments
open output.trace
```

## Best Practices

1. **Profile on device**, not simulator
2. **Use Release configuration** for realistic results
3. **Focus on user actions** (launch, scroll, search)
4. **Compare before/after** optimizations
5. **Set baselines** for performance metrics
6. **Profile regularly** during development
7. **Document findings** in performance reports
