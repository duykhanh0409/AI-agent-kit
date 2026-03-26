---
name: fix-ui
description: Fix Android UI issues (Compose or XML)
---

# Fix UI Issues

Diagnose and fix Android UI problems in Compose or XML layouts.

## Usage
```
/fix-ui [framework]
```

## Frameworks
- `compose` - Jetpack Compose issues
- `xml` - Traditional View/XML issues
- `auto` - Auto-detect

## Compose Issues

### Recomposition Loop
**Symptoms:** Infinite recomposition, performance issues

**Fix:**
```kotlin
// BAD: Creates new object every recomposition
@Composable
fun Bad() {
    val state = remember { MutableState() } // New instance!
}

// GOOD: Stable reference
@Composable
fun Good() {
    val state = remember { mutableStateOf(0) }
}
```

### State Not Updating
**Symptoms:** UI doesn't reflect state changes

**Fix:**
```kotlin
// BAD: Not observable
var counter = 0

// GOOD: Observable state
var counter by remember { mutableStateOf(0) }
```

### Missing Keys in LazyColumn
**Symptoms:** Items jumping, incorrect state

**Fix:**
```kotlin
LazyColumn {
    items(
        items = users,
        key = { it.id } // Add unique key
    ) { user ->
        UserItem(user)
    }
}
```

## XML Issues

### ConstraintLayout Misalignment
Use Layout Inspector in Android Studio.

### RecyclerView Not Updating
```kotlin
// Ensure DiffUtil is working
adapter.submitList(newList.toList()) // Create new list instance
```

### View Not Visible
Check:
- `visibility` attribute
- `alpha` value
- Layout constraints
- Parent clipping

## Debug Tools

```bash
# Enable layout bounds
adb shell setprop debug.layout true

# Layout Inspector
# Android Studio → Tools → Layout Inspector
```

## Performance

```kotlin
// Compose: Check recomposition count
@Composable
fun Debug() {
    SideEffect {
        Log.d("Recomposition", "Component recomposed")
    }
}
```
