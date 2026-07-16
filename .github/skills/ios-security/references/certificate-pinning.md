# Certificate Pinning

## URLSession Delegate Pinning
```swift
class PinnedSessionDelegate: NSObject, URLSessionDelegate {
    private let pinnedHashes: Set<String>

    init(pinnedHashes: Set<String>) {
        self.pinnedHashes = pinnedHashes
    }

    func urlSession(_ session: URLSession,
                    didReceive challenge: URLAuthenticationChallenge,
                    completionHandler: @escaping (URLSession.AuthChallengeDisposition, URLCredential?) -> Void) {
        guard let trust = challenge.protectionSpace.serverTrust,
              let certificate = SecTrustGetCertificateAtIndex(trust, 0) else {
            completionHandler(.cancelAuthenticationChallenge, nil)
            return
        }
        let serverHash = sha256(data: SecCertificateCopyData(certificate) as Data)
        if pinnedHashes.contains(serverHash) {
            completionHandler(.useCredential, URLCredential(trust: trust))
        } else {
            completionHandler(.cancelAuthenticationChallenge, nil)
        }
    }
}
```

## Public Key Pinning (preferred over cert pinning)
```swift
func extractPublicKeyHash(from certificate: SecCertificate) -> String? {
    guard let publicKey = SecCertificateCopyKey(certificate) else { return nil }
    guard let data = SecKeyCopyExternalRepresentation(publicKey, nil) as Data? else { return nil }
    return sha256(data: data)
}
```

## Warning
- Pin backup keys (rotation)
- Monitor certificate expiry
- Have a fallback/bypass mechanism for emergencies
- Test pinning with Charles Proxy / mitmproxy
