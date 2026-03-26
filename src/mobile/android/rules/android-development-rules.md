# Android Development Rules

## General Guidelines

- Follow official Android documentation and Jetpack best practices
- Use Kotlin as the primary language (avoid Java for new code)
- Target minSdk 24+ and targetSdk 34 unless specific requirements dictate otherwise
- Keep APK/AAB size minimal—use App Bundle, remove unused resources

## Architecture

### Pattern Selection
- **Small apps**: MVVM with Repository
- **Medium apps**: MVVM + Use Cases
- **Large apps**: Clean Architecture with multi-module structure

### Module Structure
```
:app              → Entry point, DI setup
:core:domain      → Entities, use cases, repository interfaces
:core:data        → Repository implementations, data sources
:core:ui          → Shared composables, themes, resources
:feature:*        → Feature-specific modules
```

## Code Organization

### File Naming
- Use PascalCase for classes: `UserRepository.kt`
- Use camelCase for functions: `getUserById()`
- Use lowercase with underscores for resources: `ic_user_avatar.xml`

### Package Structure
```
com.example.app
├── di/                 → Hilt modules
├── data/
│   ├── local/          → Room, SharedPreferences
│   ├── remote/         → Retrofit, API models
│   └── repository/     → Repository implementations
├── domain/
│   ├── model/          → Domain models
│   └── usecase/        → Business logic
└── ui/
    ├── theme/          → Compose theme
    ├── components/     → Reusable composables
    └── screens/        → Screen composables + ViewModels
```

## Kotlin Style

### Preferred Patterns
```kotlin
// Use data classes
data class User(val id: String, val name: String)

// Use sealed classes for states
sealed class UiState<out T> {
    data object Loading : UiState<Nothing>()
    data class Success<T>(val data: T) : UiState<T>()
    data class Error(val message: String) : UiState<Nothing>()
}

// Use extension functions
fun Context.showToast(message: String) {
    Toast.makeText(this, message, Toast.LENGTH_SHORT).show()
}
```

### Avoid
- Using `!!` operator without justification
- Mutable public properties (use private backing fields)
- Blocking main thread with synchronous operations
- Catching generic Exception without handling

## Coroutines & Flow

- Use `viewModelScope` for ViewModel operations
- Use `lifecycleScope` for Activity/Fragment
- Prefer `StateFlow` for UI state, `SharedFlow` for events
- Use `flowOn(Dispatchers.IO)` for IO operations
- Handle cancellation properly

## Testing

- Write unit tests for ViewModels, Use Cases, and Repositories
- Aim for 70%+ coverage on business logic
- Use MockK for mocking dependencies
- Use Robolectric for Android framework tests
- Write UI tests for critical user flows only

## Dependencies

- Use Version Catalog (`libs.versions.toml`)
- Keep dependencies up to date (run `dependencyUpdates` regularly)
- Prefer official Jetpack libraries over third-party when equivalent
- Audit new dependencies for security and maintenance

## Security

- Never commit secrets (API keys, credentials)
- Use EncryptedSharedPreferences for sensitive data
- Enable minification and obfuscation for release
- Implement certificate pinning for production APIs
- Follow OWASP Mobile Security guidelines

## Performance

- Use lazy loading and pagination
- Optimize images with Coil/Glide
- Profile with Android Studio Profiler
- Avoid memory leaks (use lifecycle-aware components)
- Enable Baseline Profiles for startup optimization

## Accessibility

- Add `contentDescription` to all interactive elements
- Ensure touch targets are at least 48dp
- Support dynamic text scaling
- Test with TalkBack enabled
- Use semantic properties in Compose
