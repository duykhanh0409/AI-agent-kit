# Keychain Usage

## Save to Keychain
```swift
func saveToKeychain(key: String, data: Data) throws {
    let query: [String: Any] = [
        kSecClass as String: kSecClassGenericPassword,
        kSecAttrAccount as String: key,
        kSecValueData as String: data,
        kSecAttrAccessible as String: kSecAttrAccessibleAfterFirstUnlock
    ]
    SecItemDelete(query as CFDictionary)
    let status = SecItemAdd(query as CFDictionary, nil)
    guard status == errSecSuccess else {
        throw KeychainError.saveFailed(status)
    }
}
```

## Read from Keychain
```swift
func readFromKeychain(key: String) throws -> Data? {
    let query: [String: Any] = [
        kSecClass as String: kSecClassGenericPassword,
        kSecAttrAccount as String: key,
        kSecReturnData as String: true,
        kSecMatchLimit as String: kSecMatchLimitOne
    ]
    var result: AnyObject?
    let status = SecItemCopyMatching(query as CFDictionary, &result)
    guard status == errSecSuccess else { return nil }
    return result as? Data
}
```

## Delete from Keychain
```swift
func deleteFromKeychain(key: String) {
    let query: [String: Any] = [
        kSecClass as String: kSecClassGenericPassword,
        kSecAttrAccount as String: key
    ]
    SecItemDelete(query as CFDictionary)
}
```

## Biometric Protection
```swift
let context = LAContext()
let access = SecAccessControlCreateWithFlags(
    nil, kSecAttrAccessibleWhenPasscodeSetThisDeviceOnly,
    .biometryCurrentSet, nil
)
// Add kSecAttrAccessControl: access to query
```

## Accessibility Levels
| Level | Description |
|-------|-------------|
| kSecAttrAccessibleAfterFirstUnlock | Available after first unlock (recommended) |
| kSecAttrAccessibleWhenUnlocked | Only when unlocked |
| kSecAttrAccessibleWhenPasscodeSetThisDeviceOnly | Requires passcode, no backup |
