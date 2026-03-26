---
name: kotlin-patterns
description: Kotlin patterns - coroutines, Flow, sealed classes, extension functions
version: 1.0.0
languages: [kotlin]
platforms: [android]
tags: [kotlin, coroutines, flow, sealed-classes, extensions, dsl]
---

# Kotlin Patterns

Modern Kotlin patterns for Android development.

## Coroutines

### Structured Concurrency

```kotlin
class UserRepository(
    private val api: ApiService,
    private val db: UserDao,
    private val dispatcher: CoroutineDispatcher = Dispatchers.IO
) {
    suspend fun getUsers(): List<User> = withContext(dispatcher) {
        try {
            val users = api.getUsers()
            db.insertAll(users)
            users
        } catch (e: IOException) {
            db.getAllUsers() // Fallback to cache
        }
    }
}
```

### Parallel Operations

```kotlin
suspend fun loadDashboard(): Dashboard = coroutineScope {
    val userDeferred = async { userRepository.getUser() }
    val ordersDeferred = async { orderRepository.getOrders() }
    val notificationsDeferred = async { notificationRepository.getUnread() }

    Dashboard(
        user = userDeferred.await(),
        orders = ordersDeferred.await(),
        notifications = notificationsDeferred.await()
    )
}
```

### Exception Handling

```kotlin
val handler = CoroutineExceptionHandler { _, exception ->
    Timber.e(exception, "Coroutine failed")
}

viewModelScope.launch(handler) {
    // If this throws, handler catches it
    riskyOperation()
}
```

## Flow

### StateFlow & SharedFlow

```kotlin
class UserViewModel(private val repository: UserRepository) : ViewModel() {
    // State (always has current value)
    private val _uiState = MutableStateFlow<UiState>(UiState.Loading)
    val uiState: StateFlow<UiState> = _uiState.asStateFlow()

    // Events (no replay, one-shot)
    private val _events = MutableSharedFlow<Event>()
    val events: SharedFlow<Event> = _events.asSharedFlow()

    fun loadUsers() {
        viewModelScope.launch {
            _uiState.value = UiState.Loading
            repository.getUsers()
                .catch { _uiState.value = UiState.Error(it.message) }
                .collect { _uiState.value = UiState.Success(it) }
        }
    }

    fun onUserClicked(user: User) {
        viewModelScope.launch {
            _events.emit(Event.NavigateToDetail(user.id))
        }
    }
}
```

### Flow Operators

```kotlin
repository.searchUsers(query)
    .debounce(300) // Wait for typing pause
    .distinctUntilChanged() // Ignore duplicate queries
    .flatMapLatest { query -> // Cancel previous search
        repository.search(query)
    }
    .catch { emit(emptyList()) }
    .flowOn(Dispatchers.IO)
    .collect { results -> updateUI(results) }
```

## Sealed Classes

### Result Pattern

```kotlin
sealed class Result<out T> {
    data class Success<T>(val data: T) : Result<T>()
    data class Error(val exception: Throwable) : Result<Nothing>()
    data object Loading : Result<Nothing>()
}

// Usage with exhaustive when
fun handleResult(result: Result<User>) {
    when (result) {
        is Result.Loading -> showLoading()
        is Result.Success -> showUser(result.data)
        is Result.Error -> showError(result.exception)
    }
}
```

### Navigation Events

```kotlin
sealed class NavigationEvent {
    data object Back : NavigationEvent()
    data class ToDetail(val id: String) : NavigationEvent()
    data class ToWebView(val url: String) : NavigationEvent()
}
```

## Extension Functions

```kotlin
// Context extensions
fun Context.showToast(message: String, duration: Int = Toast.LENGTH_SHORT) {
    Toast.makeText(this, message, duration).show()
}

// View extensions
fun View.visible() { visibility = View.VISIBLE }
fun View.gone() { visibility = View.GONE }
fun View.invisible() { visibility = View.INVISIBLE }

// String extensions
fun String.isValidEmail(): Boolean =
    android.util.Patterns.EMAIL_ADDRESS.matcher(this).matches()

// Result extensions
inline fun <T> Result<T>.onSuccessOrNull(): T? = getOrNull()

suspend inline fun <T> Result<T>.onSuccessSuspend(
    crossinline action: suspend (T) -> Unit
): Result<T> {
    if (isSuccess) action(getOrThrow())
    return this
}
```

## DSL Builders

```kotlin
// Type-safe builder
class DialogBuilder {
    var title: String = ""
    var message: String = ""
    private var onConfirm: (() -> Unit)? = null

    fun onConfirm(action: () -> Unit) {
        onConfirm = action
    }

    fun build(context: Context): AlertDialog =
        AlertDialog.Builder(context)
            .setTitle(title)
            .setMessage(message)
            .setPositiveButton("OK") { _, _ -> onConfirm?.invoke() }
            .create()
}

fun showDialog(context: Context, init: DialogBuilder.() -> Unit): AlertDialog {
    return DialogBuilder().apply(init).build(context)
}

// Usage
showDialog(context) {
    title = "Confirm"
    message = "Delete this item?"
    onConfirm { viewModel.deleteItem() }
}
```

## Delegation

```kotlin
// Property delegation
class PreferencesDelegate<T>(
    private val prefs: SharedPreferences,
    private val key: String,
    private val defaultValue: T
) : ReadWriteProperty<Any, T> {
    @Suppress("UNCHECKED_CAST")
    override fun getValue(thisRef: Any, property: KProperty<*>): T =
        prefs.all[key] as? T ?: defaultValue

    override fun setValue(thisRef: Any, property: KProperty<*>, value: T) {
        prefs.edit {
            when (value) {
                is String -> putString(key, value)
                is Int -> putInt(key, value)
                is Boolean -> putBoolean(key, value)
            }
        }
    }
}

// Usage
class Settings(prefs: SharedPreferences) {
    var theme: String by PreferencesDelegate(prefs, "theme", "system")
    var notificationsEnabled: Boolean by PreferencesDelegate(prefs, "notifications", true)
}
```
