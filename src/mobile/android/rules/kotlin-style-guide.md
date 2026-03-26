# Kotlin Style Guide

Based on official Kotlin coding conventions and Android best practices.

## Naming Conventions

### Classes and Interfaces
```kotlin
// PascalCase
class UserRepository
interface AuthService
object NetworkModule
```

### Functions and Properties
```kotlin
// camelCase
fun getUserById(id: String): User
val isLoading: Boolean
var currentUser: User?
```

### Constants
```kotlin
// SCREAMING_SNAKE_CASE for true constants
const val MAX_RETRY_COUNT = 3
val DEFAULT_TIMEOUT = 30.seconds // Not const, but immutable
```

### Backing Properties
```kotlin
private val _uiState = MutableStateFlow<UiState>(UiState.Loading)
val uiState: StateFlow<UiState> = _uiState.asStateFlow()
```

## Formatting

### Indentation
- Use 4 spaces (no tabs)
- Continuation indent: 8 spaces

### Line Length
- Maximum 120 characters
- Break long chains at dots

### Braces
```kotlin
// K&R style
if (condition) {
    // ...
} else {
    // ...
}

// Single expression functions can omit braces
fun double(x: Int) = x * 2
```

## Functions

### Declaration Order
1. Overrides and interface implementations
2. Public functions
3. Internal functions
4. Private functions

### Parameters
```kotlin
// Multiple parameters: one per line when exceeds line limit
fun createUser(
    id: String,
    name: String,
    email: String,
    avatarUrl: String? = null
): User {
    // ...
}

// Default arguments over overloads
fun connect(
    host: String,
    port: Int = 8080,
    timeout: Duration = 30.seconds
)
```

### Single Expression Functions
```kotlin
// Prefer for simple transformations
fun User.toEntity() = UserEntity(id, name, email)

// Use block body for complex logic
fun calculateDiscount(order: Order): BigDecimal {
    val baseDiscount = order.items.size * 0.05
    val loyaltyBonus = if (order.user.isPremium) 0.1 else 0.0
    return (baseDiscount + loyaltyBonus).toBigDecimal()
}
```

## Null Safety

### Avoid `!!`
```kotlin
// BAD
val name = user!!.name

// GOOD
val name = user?.name ?: "Unknown"

// GOOD - when null is truly unexpected
val name = requireNotNull(user) { "User must not be null" }.name
```

### Smart Casts
```kotlin
// Use smart casts
when (result) {
    is Success -> handleSuccess(result.data)
    is Error -> handleError(result.message)
}

// let for null checks with scope
user?.let { saveUser(it) }
```

## Collections

### Prefer Immutable
```kotlin
// GOOD
val items: List<Item> = listOf(item1, item2)

// Only when mutation needed
val mutableItems: MutableList<Item> = mutableListOf()
```

### Collection Operations
```kotlin
// Chain operations
val activeUsers = users
    .filter { it.isActive }
    .sortedBy { it.name }
    .take(10)

// Use sequence for large collections
val result = items.asSequence()
    .filter { it.isValid }
    .map { it.transform() }
    .toList()
```

## Classes

### Data Classes
```kotlin
data class User(
    val id: String,
    val name: String,
    val email: String,
    val createdAt: Instant = Instant.now()
)
```

### Sealed Classes
```kotlin
sealed class Result<out T> {
    data class Success<T>(val data: T) : Result<T>()
    data class Error(val exception: Throwable) : Result<Nothing>()
    data object Loading : Result<Nothing>()
}
```

### Object Declarations
```kotlin
// Singletons
object Analytics {
    fun track(event: String) { /* ... */ }
}

// Companion objects for factory methods
class User private constructor(val id: String) {
    companion object {
        fun create(id: String): User = User(id)
    }
}
```

## Coroutines

### Scope Functions
```kotlin
// launch for fire-and-forget
viewModelScope.launch {
    repository.syncData()
}

// async for parallel operations
val user = async { userRepo.getUser() }
val orders = async { orderRepo.getOrders() }
val dashboard = Dashboard(user.await(), orders.await())
```

### Flow
```kotlin
// Prefer StateFlow for state
private val _state = MutableStateFlow(initialState)
val state: StateFlow<State> = _state.asStateFlow()

// Prefer SharedFlow for events
private val _events = MutableSharedFlow<Event>()
val events: SharedFlow<Event> = _events.asSharedFlow()
```

## Documentation

### KDoc
```kotlin
/**
 * Fetches user by ID from remote API with local caching.
 *
 * @param id The unique user identifier
 * @return User if found, null otherwise
 * @throws NetworkException if API call fails
 */
suspend fun getUserById(id: String): User?
```

### Comments
```kotlin
// Use comments for "why", not "what"
// BAD: Increment counter
counter++

// GOOD: Retry count starts at 1 because first attempt isn't a retry
var retryCount = 1
```
