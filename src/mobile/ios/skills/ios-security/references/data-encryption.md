# Data Encryption

## CryptoKit (iOS 13+)
```swift
import CryptoKit

// AES-GCM Encryption
func encrypt(data: Data, key: SymmetricKey) throws -> Data {
    let sealedBox = try AES.GCM.seal(data, using: key)
    return sealedBox.combined!
}

func decrypt(data: Data, key: SymmetricKey) throws -> Data {
    let sealedBox = try AES.GCM.SealedBox(combined: data)
    return try AES.GCM.open(sealedBox, using: key)
}

// Key Generation
let key = SymmetricKey(size: .bits256)
```

## Hashing
```swift
import CryptoKit

func sha256(data: Data) -> String {
    let digest = SHA256.hash(data: data)
    return digest.map { String(format: "%02x", $0) }.joined()
}
```

## Key Derivation (HKDF)
```swift
let derivedKey = HKDF<SHA256>.deriveKey(
    inputKeyMaterial: SymmetricKey(data: password.data(using: .utf8)!),
    salt: salt,
    outputByteCount: 32
)
```

## Best Practices
- Use CryptoKit over CommonCrypto (modern, safer API)
- Store encryption keys in Keychain, never in UserDefaults
- Use AES-GCM (authenticated encryption) over AES-CBC
- Derive keys from passwords using HKDF or PBKDF2
- Wipe sensitive data from memory when done
