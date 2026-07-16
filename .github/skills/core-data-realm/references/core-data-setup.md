# Core Data Setup

## Persistent Container
```swift
lazy var persistentContainer: NSPersistentContainer = {
    let container = NSPersistentContainer(name: "AppModel")
    container.loadPersistentStores { _, error in
        if let error = error { fatalError("Core Data failed: \(error)") }
    }
    container.viewContext.automaticallyMergesChangesFromParent = true
    return container
}()

var viewContext: NSManagedObjectContext { persistentContainer.viewContext }
```

## CRUD Operations
```swift
// Create
let user = User(context: viewContext)
user.name = "John"
try viewContext.save()

// Read
let request = User.fetchRequest()
request.predicate = NSPredicate(format: "name == %@", "John")
request.sortDescriptors = [NSSortDescriptor(keyPath: \User.name, ascending: true)]
let users = try viewContext.fetch(request)

// Update
user.name = "Jane"
try viewContext.save()

// Delete
viewContext.delete(user)
try viewContext.save()
```

## Background Context
```swift
persistentContainer.performBackgroundTask { context in
    // Heavy operations here
    try? context.save()
}
```
