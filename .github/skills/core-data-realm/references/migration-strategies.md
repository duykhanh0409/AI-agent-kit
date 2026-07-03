# Migration Strategies

## Core Data Lightweight Migration
```swift
let description = NSPersistentStoreDescription()
description.shouldMigrateStoreAutomatically = true
description.shouldInferMappingModelAutomatically = true
container.persistentStoreDescriptions = [description]
```
Supports: add/remove attributes, add/remove entities, rename (with renaming ID).

## Core Data Custom Migration
```swift
// Create mapping model in Xcode
// Source model → Destination model
// Use NSEntityMigrationPolicy for custom logic
```

## Realm Migration
```swift
let config = Realm.Configuration(
    schemaVersion: 2,
    migrationBlock: { migration, oldSchemaVersion in
        if oldSchemaVersion < 2 {
            migration.enumerateObjects(ofType: Task.className()) { oldObject, newObject in
                newObject?["priority"] = 0 // New field default
            }
        }
    }
)
Realm.Configuration.defaultConfiguration = config
```

## Best Practices
- Always increment schema version
- Test migrations with real data before release
- Keep migration blocks backward-compatible
- Use lightweight/automatic migration when possible
- Back up database before destructive migrations
