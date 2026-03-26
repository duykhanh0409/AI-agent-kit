---
name: android-architecture
description: Android architectural patterns - MVVM, MVI, Clean Architecture with Jetpack components
version: 1.0.0
languages: [kotlin, java]
platforms: [android]
tags: [architecture, mvvm, mvi, clean-architecture, jetpack, patterns]
---

# Android Architecture Patterns

Guide for choosing and implementing Android architectural patterns.

## Decision Matrix

| Project Size | Recommended | Reasoning |
|--------------|-------------|-----------|
| Small (1-3 screens) | MVVM | Simple, Google recommended |
| Medium (4-15 screens) | MVVM + Repository | Testable, separation of concerns |
| Large (15+ screens) | Clean Architecture | Scalable, modular, team-friendly |
| Complex state | MVI | Predictable, unidirectional flow |

## MVVM (Model-View-ViewModel)

**When to use:** Most Android apps, Jetpack integration, testability focus

```kotlin
// ViewModel with StateFlow
class UserViewModel(
    private val repository: UserRepository
) : ViewModel() {
    private val _uiState = MutableStateFlow<UiState>(UiState.Loading)
    val uiState: StateFlow<UiState> = _uiState.asStateFlow()

    fun fetchUsers() = viewModelScope.launch {
        _uiState.value = UiState.Loading
        repository.getUsers()
            .onSuccess { _uiState.value = UiState.Success(it) }
            .onFailure { _uiState.value = UiState.Error(it.message) }
    }
}

// Compose UI
@Composable
fun UserListScreen(viewModel: UserViewModel = hiltViewModel()) {
    val uiState by viewModel.uiState.collectAsStateWithLifecycle()

    when (val state = uiState) {
        is UiState.Loading -> CircularProgressIndicator()
        is UiState.Success -> UserList(state.users)
        is UiState.Error -> ErrorMessage(state.message)
    }
}
```

**Benefits:** Official recommendation, Lifecycle-aware, testable
**Drawbacks:** Can become complex with multiple data sources

## MVI (Model-View-Intent)

**When to use:** Complex state management, strict unidirectional flow

```kotlin
// State, Intent, and Side Effects
data class UserState(
    val users: List<User> = emptyList(),
    val isLoading: Boolean = false,
    val error: String? = null
)

sealed class UserIntent {
    object LoadUsers : UserIntent()
    data class DeleteUser(val id: String) : UserIntent()
}

sealed class UserEffect {
    data class ShowSnackbar(val message: String) : UserEffect()
}
```

**Benefits:** Predictable state, easy debugging, time-travel
**Drawbacks:** Boilerplate, learning curve

## Clean Architecture

**When to use:** Large teams, long-term projects, multi-module apps

**Layers:**
1. **Domain** - Use cases, entities, repository interfaces
2. **Data** - Repository implementations, data sources, mappers
3. **Presentation** - ViewModels, Compose/XML UI, Navigation

**Module structure:**
```
app/
├── :core:domain/      # Entities, use cases, interfaces
├── :core:data/        # Repositories, API, database
├── :core:ui/          # Shared composables, themes
├── :feature:home/     # Feature-specific code
└── :feature:profile/
```

## Dependency Injection

Use Hilt for DI:

```kotlin
@Module
@InstallIn(SingletonComponent::class)
object DataModule {
    @Provides
    @Singleton
    fun provideUserRepository(api: ApiService, db: AppDatabase): UserRepository =
        UserRepositoryImpl(api, db)
}
```

## Reference Files

- `references/mvvm-pattern.md` - MVVM with StateFlow/SharedFlow
- `references/mvi-pattern.md` - MVI implementation guide
- `references/clean-architecture.md` - Multi-module structure
