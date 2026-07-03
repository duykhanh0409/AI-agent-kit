# URLSession Patterns

## Async/Await (iOS 15+)
```swift
func fetchData<T: Decodable>(from url: URL) async throws -> T {
    let (data, response) = try await URLSession.shared.data(from: url)
    guard let httpResponse = response as? HTTPURLResponse,
          (200...299).contains(httpResponse.statusCode) else {
        throw NetworkError.invalidResponse
    }
    return try JSONDecoder().decode(T.self, from: data)
}
```

## POST Request
```swift
func post<T: Encodable, R: Decodable>(to url: URL, body: T) async throws -> R {
    var request = URLRequest(url: url)
    request.httpMethod = "POST"
    request.setValue("application/json", forHTTPHeaderField: "Content-Type")
    request.httpBody = try JSONEncoder().encode(body)
    let (data, _) = try await URLSession.shared.data(for: request)
    return try JSONDecoder().decode(R.self, from: data)
}
```

## Upload/Download
```swift
// Upload
let (data, _) = try await URLSession.shared.upload(for: request, from: fileData)

// Download with progress
let (localURL, _) = try await URLSession.shared.download(from: url)
```

## Custom Configuration
```swift
let config = URLSessionConfiguration.default
config.timeoutIntervalForRequest = 30
config.waitsForConnectivity = true
config.httpAdditionalHeaders = ["Authorization": "Bearer \(token)"]
let session = URLSession(configuration: config)
```
