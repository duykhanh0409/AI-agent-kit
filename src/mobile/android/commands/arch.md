---
name: arch
description: Analyze and visualize Android project architecture
---

# Analyze Architecture

Analyze project structure, dependencies, and architecture patterns.

## Usage
```
/arch [analysis]
```

## Analysis Types
- `structure` - Module and package structure
- `dependencies` - Dependency graph
- `patterns` - Architecture pattern detection
- `metrics` - Code metrics

## Module Structure

```bash
# List all modules
./gradlew projects

# Module dependencies
./gradlew :app:dependencies --configuration implementation
```

## Architecture Patterns

### MVVM Detection
- ViewModels extending `ViewModel`
- StateFlow/LiveData usage
- Repository pattern

### Clean Architecture Detection
- Domain, Data, Presentation layers
- Use Cases
- Repository interfaces vs implementations

### MVI Detection
- Intent/Action classes
- Reducer functions
- State immutability

## Dependency Analysis

```bash
# Full dependency tree
./gradlew dependencies

# Runtime dependencies only
./gradlew dependencies --configuration releaseRuntimeClasspath

# Find dependency path
./gradlew dependencyInsight --dependency okhttp
```

## Code Metrics

```bash
# Line count by module
find . -name "*.kt" | xargs wc -l

# Class count
find . -name "*.kt" -exec grep -l "^class " {} \; | wc -l
```

## Visualization

### Module Graph
Use [Gradle Module Graph](https://github.com/ArsenyYankovsky/gradle-module-graph):

```bash
./gradlew generateModulesGraphvizText
# Output: Mermaid/Graphviz diagram
```

### Dependency Graph
```bash
# Export for visualization
./gradlew htmlDependencyReport
```

## Best Practices Check

- [ ] Feature modules are isolated
- [ ] Core modules don't depend on features
- [ ] Domain has no Android dependencies
- [ ] Data only exposes interfaces to domain
- [ ] UI depends only on domain, not data
