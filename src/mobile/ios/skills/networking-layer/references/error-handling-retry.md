# Error Handling & Retry

## Custom Error Types
```swift
enum NetworkError: LocalizedError {
    case invalidResponse
    case httpError(statusCode: Int)
    case decodingFailed(Error)
    case noConnection
    case timeout

    var errorDescription: String? {
        switch self {
        case .invalidResponse: return "Invalid server response"
        case .httpError(let code): return "HTTP error: \(code)"
        case .decodingFailed(let err): return "Decoding failed: \(err.localizedDescription)"
        case .noConnection: return "No internet connection"
        case .timeout: return "Request timed out"
        }
    }
}
```

## Retry with Exponential Backoff
```swift
func withRetry<T>(maxAttempts: Int = 3, task: () async throws -> T) async throws -> T {
    var lastError: Error?
    for attempt in 0..<maxAttempts {
        do {
            return try await task()
        } catch {
            lastError = error
            if attempt < maxAttempts - 1 {
                let delay = pow(2.0, Double(attempt))
                try await Task.sleep(nanoseconds: UInt64(delay * 1_000_000_000))
            }
        }
    }
    throw lastError!
}

// Usage
let users: [User] = try await withRetry { try await client.request(.getUsers) }
```

## Connectivity Check
```swift
import Network

let monitor = NWPathMonitor()
monitor.pathUpdateHandler = { path in
    if path.status == .satisfied { /* connected */ }
}
monitor.start(queue: .global())
```
