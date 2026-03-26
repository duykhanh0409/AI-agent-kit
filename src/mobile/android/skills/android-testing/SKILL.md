---
name: android-testing
description: Android testing with JUnit, Espresso, Robolectric, and MockK
version: 1.0.0
languages: [kotlin]
platforms: [android]
tags: [testing, junit, espresso, robolectric, mockk, ui-test]
---

# Android Testing

Comprehensive guide for Android unit, integration, and UI testing.

## Testing Pyramid

| Layer | Tools | Speed | Use For |
|-------|-------|-------|---------|
| Unit | JUnit5, MockK | Fast | ViewModels, Use Cases, Utils |
| Integration | Robolectric | Medium | Repositories, DB, SharedPrefs |
| UI | Espresso, Compose Testing | Slow | Critical user flows |

## Unit Testing with JUnit5 + MockK

```kotlin
@ExtendWith(MockKExtension::class)
class UserViewModelTest {
    @MockK
    private lateinit var repository: UserRepository

    private lateinit var viewModel: UserViewModel

    @BeforeEach
    fun setup() {
        MockKAnnotations.init(this)
        viewModel = UserViewModel(repository)
    }

    @Test
    fun `fetchUsers emits success state`() = runTest {
        // Given
        val users = listOf(User("1", "John"))
        coEvery { repository.getUsers() } returns Result.success(users)

        // When
        viewModel.fetchUsers()

        // Then
        val state = viewModel.uiState.value
        assertThat(state).isInstanceOf(UiState.Success::class.java)
        assertThat((state as UiState.Success).users).isEqualTo(users)
    }
}
```

## Compose UI Testing

```kotlin
class UserListScreenTest {
    @get:Rule
    val composeTestRule = createComposeRule()

    @Test
    fun userList_displaysUsers() {
        // Given
        val users = listOf(User("1", "John"), User("2", "Jane"))

        // When
        composeTestRule.setContent {
            UserListScreen(users = users)
        }

        // Then
        composeTestRule.onNodeWithText("John").assertIsDisplayed()
        composeTestRule.onNodeWithText("Jane").assertIsDisplayed()
    }

    @Test
    fun userList_clickNavigates() {
        composeTestRule.onNodeWithText("John").performClick()
        // Assert navigation occurred
    }
}
```

## Espresso (View-based UI)

```kotlin
@RunWith(AndroidJUnit4::class)
class LoginActivityTest {
    @get:Rule
    val activityRule = ActivityScenarioRule(LoginActivity::class.java)

    @Test
    fun login_withValidCredentials_navigatesToHome() {
        onView(withId(R.id.emailInput)).perform(typeText("user@test.com"))
        onView(withId(R.id.passwordInput)).perform(typeText("password"))
        onView(withId(R.id.loginButton)).perform(click())

        onView(withId(R.id.homeScreen)).check(matches(isDisplayed()))
    }
}
```

## Robolectric (Integration)

```kotlin
@RunWith(RobolectricTestRunner::class)
@Config(sdk = [34])
class SettingsRepositoryTest {
    private lateinit var context: Context
    private lateinit var repository: SettingsRepository

    @Before
    fun setup() {
        context = ApplicationProvider.getApplicationContext()
        repository = SettingsRepository(context)
    }

    @Test
    fun saveTheme_persistsToSharedPrefs() {
        repository.saveTheme(Theme.DARK)

        val saved = repository.getTheme()
        assertThat(saved).isEqualTo(Theme.DARK)
    }
}
```

## Test Dependencies (build.gradle.kts)

```kotlin
dependencies {
    // Unit testing
    testImplementation("org.junit.jupiter:junit-jupiter:5.10.0")
    testImplementation("io.mockk:mockk:1.13.8")
    testImplementation("org.jetbrains.kotlinx:kotlinx-coroutines-test:1.7.3")
    testImplementation("com.google.truth:truth:1.1.5")

    // Robolectric
    testImplementation("org.robolectric:robolectric:4.11")

    // UI testing
    androidTestImplementation("androidx.compose.ui:ui-test-junit4")
    androidTestImplementation("androidx.test.espresso:espresso-core:3.5.1")
    debugImplementation("androidx.compose.ui:ui-test-manifest")
}
```

## Running Tests

```bash
# Unit tests
./gradlew test

# Connected tests (requires device/emulator)
./gradlew connectedAndroidTest

# Specific module
./gradlew :feature:home:test

# With coverage
./gradlew testDebugUnitTestCoverage
```
