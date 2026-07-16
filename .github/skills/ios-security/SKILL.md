---
name: ios-security
description: iOS security patterns. Use for Keychain, biometrics, encryption, certificate pinning.
version: 1.0.0
languages: [swift]
---

# iOS Security Skill

## When to Use
- Store sensitive data in Keychain
- Implement biometric authentication
- Secure network connections (SSL pinning)
- Encrypt user data at rest

## Keychain
Load: references/keychain-usage.md

## Certificate Pinning
Load: references/certificate-pinning.md

## Data Encryption
Load: references/data-encryption.md

## Compliance
- GDPR: User data consent + right to deletion
- PCI-DSS: Payment data encryption
- App Store: Privacy manifest required (2024+)
- HIPAA: Health data requires additional encryption
