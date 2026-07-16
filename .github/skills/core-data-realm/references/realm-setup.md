# Realm Setup

## Model Definition
```swift
import RealmSwift

class Task: Object {
    @Persisted(primaryKey: true) var id: ObjectId
    @Persisted var title: String
    @Persisted var isCompleted = false
    @Persisted var createdAt = Date()
    @Persisted var tags: List<Tag>
}

class Tag: Object {
    @Persisted var name: String
    @Persisted(originProperty: "tags") var tasks: LinkingObjects<Task>
}
```

## CRUD Operations
```swift
let realm = try! Realm()

// Create
try realm.write {
    let task = Task()
    task.title = "New Task"
    realm.add(task)
}

// Read
let tasks = realm.objects(Task.self)
    .where { $0.isCompleted == false }
    .sorted(byKeyPath: "createdAt", ascending: false)

// Update
try realm.write { task.isCompleted = true }

// Delete
try realm.write { realm.delete(task) }
```

## Observe Changes
```swift
let token = tasks.observe { changes in
    switch changes {
    case .initial(let results): // Initial load
    case .update(_, let deletions, let insertions, let modifications): // Changes
    case .error(let error): // Error
    }
}
// Keep token alive, invalidate on deinit
```
