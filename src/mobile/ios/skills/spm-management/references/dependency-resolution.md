# Dependency Resolution

## Package.resolved

**Location:** `MyApp.xcodeproj/project.xcworkspace/xcshareddata/swiftpm/Package.resolved`

**Purpose:** Locks exact versions of all dependencies (like package-lock.json).

**Example:**
```json
{
  "pins": [
    {
      "identity": "alamofire",
      "kind": "remoteSourceControl",
      "location": "https://github.com/Alamofire/Alamofire",
      "state": {
        "revision": "f455c2975872ccd2d9c81594c658af65716e9b9a",
        "version": "5.8.1"
      }
    }
  ],
  "version": 2
}
```

**Best Practices:**
- Commit `Package.resolved` to version control
- Ensures team uses same dependency versions
- CI/CD builds are reproducible

## Version Conflicts

### Scenario 1: Conflicting Version Requirements

**Problem:**
```
Package A requires Alamofire >= 5.0.0
Package B requires Alamofire >= 6.0.0
```

**Error:**
```
error: Dependencies could not be resolved because 'PackageA' depends on
'alamofire' 5.0.0..<6.0.0 and 'PackageB' depends on 'alamofire' 6.0.0..<7.0.0.
```

**Solutions:**

1. **Update Package A** (preferred):
   - Check if newer version supports Alamofire 6.x
   - Update dependency constraint

2. **Fork and patch**:
   ```swift
   dependencies: [
       .package(url: "https://github.com/yourfork/PackageA", branch: "alamofire-6")
   ]
   ```

3. **Contact maintainers**:
   - Open GitHub issue
   - Submit PR with updated constraints

### Scenario 2: Diamond Dependency

**Problem:**
```
App depends on Package A and Package B
Package A depends on Common 1.0.0
Package B depends on Common 2.0.0
```

**SPM Resolution:**
- Picks highest compatible version
- If incompatible, resolution fails

**Solution:**
```swift
// Explicitly declare preferred version
dependencies: [
    .package(url: "https://github.com/user/Common", exact: "2.0.0"),
    .package(url: "https://github.com/user/PackageA", from: "1.0.0"),
    .package(url: "https://github.com/user/PackageB", from: "2.0.0")
]
```

## Update Strategies

### Update All Packages
```bash
# Update to latest within constraints
swift package update

# Or in Xcode
File → Packages → Update to Latest Package Versions
```

### Update Specific Package
```bash
swift package update Alamofire
```

### Resolve Without Updating
```bash
# Just resolve based on Package.resolved
swift package resolve
```

### Reset and Resolve
```bash
# Clear cache and re-resolve
swift package reset
swift package resolve
```

## Cache Management

### Cache Locations
```bash
# User cache
~/Library/Caches/org.swift.swiftpm/

# Cloned repositories
~/Library/Developer/Xcode/DerivedData/
```

### Clear Cache
```bash
# Swift PM cache
rm -rf ~/Library/Caches/org.swift.swiftpm/

# Xcode derived data
rm -rf ~/Library/Developer/Xcode/DerivedData/

# Then resolve
swift package resolve
```

## Dependency Graph

### Show Dependencies
```bash
# Tree view
swift package show-dependencies

# Output:
# MyApp
# ├── Alamofire<https://github.com/Alamofire/Alamofire.git@5.8.1>
# └── SwiftLog<https://github.com/apple/swift-log.git@1.5.3>
#     └── (no dependencies)
```

### Graphviz Visualization
```bash
# Generate dot file
swift package show-dependencies --format dot > dependencies.dot

# Convert to PNG (requires graphviz)
dot -Tpng dependencies.dot -o dependencies.png
```

## Local Development

### Local Package Override
```swift
// During development, use local version
dependencies: [
    .package(path: "../LocalPackage")  // Relative or absolute path
]

// Production uses remote
// dependencies: [
//     .package(url: "https://github.com/user/Package", from: "1.0.0")
// ]
```

### Xcode Local Package
1. Drag local package folder into Xcode project
2. Xcode automatically uses local version
3. Edits in local package reflect immediately

**Remove local override:**
Right-click package → Remove

## Version Pinning

### Pin to Exact Version
```swift
dependencies: [
    .package(url: "https://github.com/user/Package", exact: "1.2.3")
]
```

### Pin to Commit
```swift
dependencies: [
    .package(url: "https://github.com/user/Package", revision: "abc123def456")
]
```

### Pin to Branch (Development)
```swift
dependencies: [
    .package(url: "https://github.com/user/Package", branch: "develop")
]
```

**Warning:** Branch pins don't create stable builds (branch can change).

## Handling Breaking Changes

### Scenario: Dependency Breaks API

**Migration steps:**

1. **Check changelog**:
   - Review CHANGELOG.md
   - Note breaking changes

2. **Update incrementally**:
   ```swift
   // Before
   .package(url: "...", from: "1.0.0")  // Currently 1.5.0

   // Step 1: Pin current working version
   .package(url: "...", exact: "1.5.0")

   // Step 2: Test with next minor
   .package(url: "...", exact: "1.6.0")

   // Step 3: After fixes, allow updates
   .package(url: "...", from: "1.6.0")
   ```

3. **Fix compilation errors**:
   - Update API calls
   - Run tests

4. **Test thoroughly**:
   - Unit tests
   - Integration tests
   - Manual testing

## CI/CD Best Practices

### Deterministic Builds
```yaml
# GitHub Actions
- name: Resolve packages
  run: swift package resolve

# Use cached Package.resolved
- name: Cache SPM
  uses: actions/cache@v3
  with:
    path: .build
    key: ${{ runner.os }}-spm-${{ hashFiles('**/Package.resolved') }}
```

### Prevent Automatic Updates
```bash
# Don't use swift package update in CI
# Always use:
swift package resolve  # Uses Package.resolved
```

## Troubleshooting

### "Unable to resolve dependencies"

**Fix 1: Clear cache**
```bash
rm -rf ~/Library/Caches/org.swift.swiftpm/
swift package resolve
```

**Fix 2: Delete Package.resolved**
```bash
rm Package.resolved
swift package resolve
```

**Fix 3: Check network**
```bash
# Test git access
git ls-remote https://github.com/Alamofire/Alamofire.git
```

### "Package has invalid manifest"

**Cause:** Incompatible Swift tools version

**Fix:**
```swift
// Update swift-tools-version in Package.swift
// swift-tools-version: 5.9  // Match Xcode version
```

### Xcode Can't Find Package

**Fix:**
1. File → Packages → Reset Package Caches
2. Clean build folder (⌘⇧K)
3. Restart Xcode

## Dependency Audit

### Security Vulnerabilities
```bash
# No built-in tool yet, use GitHub Dependabot or:
# Manual: Check GitHub security advisories for each dependency

# Future: Swift Package Index may add security scanning
```

### License Compliance
```swift
// Document dependencies' licenses
// Check Package.swift or repository LICENSE file

// Example tool:
// LicensePlist (third-party): generates license list
```

## Best Practices

1. **Commit Package.resolved** for apps (not libraries)
2. **Use semantic versioning** constraints (.upToNextMajor)
3. **Pin exact versions** for critical dependencies
4. **Test before updating** major versions
5. **Document breaking changes** in your own packages
6. **Minimize dependencies** (only add when necessary)
7. **Audit regularly** for security and updates
8. **Use local overrides** for active development
9. **Avoid branch pins** in production
10. **Keep dependencies updated** (patch security issues)
