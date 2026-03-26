# Android Code Review Checklist

## Architecture & Design

### Structure
- [ ] Follows project's architectural pattern (MVVM/MVI/Clean)
- [ ] Proper separation of concerns (UI, business logic, data)
- [ ] No Android framework dependencies in ViewModels
- [ ] Repository pattern used for data access
- [ ] Dependencies injected, not created directly

### Modules
- [ ] Feature code in correct module
- [ ] No circular dependencies between modules
- [ ] API vs Implementation dependencies correct

## Kotlin Quality

### Null Safety
- [ ] No unnecessary `!!` operators
- [ ] Proper use of `?.let`, `?:`, `requireNotNull`
- [ ] Nullable types only where truly optional

### Idioms
- [ ] Data classes for models
- [ ] Sealed classes for finite states
- [ ] Extension functions for utilities
- [ ] Scope functions used appropriately
- [ ] No Java-style getters/setters

### Collections
- [ ] Immutable collections preferred
- [ ] Sequence used for large transformations
- [ ] No modification during iteration

## Coroutines & Flow

### Scope
- [ ] `viewModelScope` used in ViewModels
- [ ] `lifecycleScope` used in UI
- [ ] No `GlobalScope` usage
- [ ] Proper dispatcher selection (IO, Default, Main)

### Flow
- [ ] StateFlow for UI state
- [ ] SharedFlow for one-time events
- [ ] `flowOn` for background operations
- [ ] Proper collection with lifecycle awareness

### Error Handling
- [ ] Exceptions caught at appropriate level
- [ ] `catch` operator used in Flow chains
- [ ] User-friendly error messages

## UI (Compose)

### State Management
- [ ] State hoisting implemented
- [ ] `remember`/`rememberSaveable` used correctly
- [ ] No state mutation during composition
- [ ] `derivedStateOf` for computed values

### Performance
- [ ] Keys provided in LazyColumn/LazyRow
- [ ] Stable/immutable parameters
- [ ] No object creation during recomposition
- [ ] Heavy operations in `remember` or ViewModel

### Accessibility
- [ ] `contentDescription` on images/icons
- [ ] Touch targets ≥ 48dp
- [ ] Semantic properties set
- [ ] Supports dynamic text scaling

## Security

### Sensitive Data
- [ ] No hardcoded secrets/API keys
- [ ] EncryptedSharedPreferences for sensitive storage
- [ ] Logs don't expose sensitive data
- [ ] Network calls use HTTPS

### Input Validation
- [ ] User input sanitized
- [ ] SQL injection prevented (Room parameters)
- [ ] Deep links validated

## Testing

### Coverage
- [ ] Unit tests for new ViewModels
- [ ] Unit tests for new Use Cases
- [ ] Repository tests if data logic added
- [ ] UI tests for critical flows

### Quality
- [ ] Tests are deterministic
- [ ] Tests don't depend on execution order
- [ ] Mocks used appropriately
- [ ] Edge cases covered

## Performance

### Memory
- [ ] No memory leaks (context references, listeners)
- [ ] Large objects not held unnecessarily
- [ ] Bitmaps properly sized and recycled

### Network
- [ ] Caching implemented where appropriate
- [ ] Pagination for large lists
- [ ] No redundant API calls

### Battery
- [ ] WorkManager for background tasks
- [ ] Location updates properly configured
- [ ] No wake locks held unnecessarily

## Build & Dependencies

### Gradle
- [ ] New dependencies added to version catalog
- [ ] No version conflicts introduced
- [ ] ProGuard rules updated if needed

### Resources
- [ ] Strings externalized (no hardcoded text)
- [ ] Dimensions in dp/sp
- [ ] Night mode supported

## Documentation

### Code Comments
- [ ] Complex logic explained
- [ ] Public APIs documented with KDoc
- [ ] TODO items tracked

### PR Description
- [ ] Clear summary of changes
- [ ] Screenshots/videos for UI changes
- [ ] Testing steps provided
- [ ] Breaking changes noted
