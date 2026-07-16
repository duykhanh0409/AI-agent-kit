---
name: core-data-realm
description: Persistence with Core Data or Realm. Use for data storage, relationships, migrations.
version: 1.0.0
languages: [swift]
---

# Core Data & Realm Skill

## When to Use
- Persist app data locally
- Model entity relationships
- Run schema migrations
- Query data efficiently

## Core Data
Load: references/core-data-setup.md

## Realm
Load: references/realm-setup.md

## Migrations
Load: references/migration-strategies.md

## Decision Guide
- Core Data: Apple ecosystem, complex queries, CloudKit sync
- Realm: Cross-platform, reactive queries, simpler API
- SwiftData: iOS 17+, modern Swift-native replacement for Core Data
- UserDefaults: Small key-value data only
