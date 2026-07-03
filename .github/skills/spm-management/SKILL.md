---
name: spm-management
description: Swift Package Manager dependency management and package creation
version: 1.0.0
languages: [swift]
platforms: [ios, macos]
tags: [spm, swift-package-manager, dependencies, packages]
---

# SPM Management Skill

Manage dependencies and create Swift Packages.

## Quick Start

### Add Package Dependency (Xcode)
1. File → Add Package Dependencies
2. Enter repository URL
3. Select version rule
4. Add to target

### Command Line
```bash
# Create new package
swift package init --type library

# Build package
swift build

# Run tests
swift test

# Update dependencies
swift package update

# Resolve dependencies
swift package resolve
```

## Package.swift Structure

```swift
// swift-tools-version: 5.9
import PackageDescription

let package = Package(
    name: "MyLibrary",
    platforms: [.iOS(.v15), .macOS(.v12)],
    products: [
        .library(name: "MyLibrary", targets: ["MyLibrary"])
    ],
    dependencies: [
        .package(url: "https://github.com/Alamofire/Alamofire", from: "5.8.0")
    ],
    targets: [
        .target(
            name: "MyLibrary",
            dependencies: ["Alamofire"]
        ),
        .testTarget(
            name: "MyLibraryTests",
            dependencies: ["MyLibrary"]
        )
    ]
)
```

## Version Constraints

```swift
// Exact version
.package(url: "...", exact: "1.2.3")

// Range
.package(url: "...", "1.0.0"..<"2.0.0")

// From (allows minor/patch updates)
.package(url: "...", from: "1.5.0")

// Up to next major
.package(url: "...", .upToNextMajor(from: "1.0.0"))

// Up to next minor
.package(url: "...", .upToNextMinor(from: "1.5.0"))

// Branch
.package(url: "...", branch: "develop")

// Commit
.package(url: "...", revision: "abc123")
```

## Common Commands

```bash
# Show dependencies
swift package show-dependencies

# Generate Xcode project (legacy)
swift package generate-xcodeproj

# Clean build artifacts
swift package clean

# Reset package cache
swift package reset
```

## Reference Files

- `references/package-swift-format.md` - Package manifest details
- `references/dependency-resolution.md` - Handling version conflicts
- `references/binary-frameworks.md` - XCFramework integration
