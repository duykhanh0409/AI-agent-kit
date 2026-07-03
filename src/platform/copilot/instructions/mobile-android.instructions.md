---
name: Android Engineering
description: Android-specific engineering conventions for Kotlin, Gradle, Compose, XML, tests, and release workflows.
applyTo: "**/*.kt,**/*.kts,**/*.java,**/build.gradle,**/build.gradle.kts,**/AndroidManifest.xml"
---

# Android Engineering

- Prefer MVVM or Clean Architecture when the surrounding codebase already uses it.
- Use Kotlin coroutines and Flow for async/state streams when appropriate.
- Preserve existing Jetpack Compose or XML patterns instead of mixing UI styles casually.
- Validate with unit tests, instrumentation tests, or Gradle build tasks when available.
- Protect keystores, signing configs, service account files, and release credentials.
- Keep Gradle changes scoped and explain dependency or plugin updates.
