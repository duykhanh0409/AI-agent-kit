# Package.swift Format

## Basic Package Structure

```swift
// swift-tools-version: 5.9
// The swift-tools-version declares the minimum version of Swift required to build this package.

import PackageDescription

let package = Package(
    name: "MyAwesomeLibrary",
    platforms: [
        .iOS(.v15),
        .macOS(.v12),
        .watchOS(.v8),
        .tvOS(.v15)
    ],
    products: [
        .library(
            name: "MyAwesomeLibrary",
            targets: ["MyAwesomeLibrary"]
        )
    ],
    dependencies: [],
    targets: [
        .target(
            name: "MyAwesomeLibrary",
            dependencies: []
        ),
        .testTarget(
            name: "MyAwesomeLibraryTests",
            dependencies: ["MyAwesomeLibrary"]
        )
    ]
)
```

## Products

### Library Product
```swift
products: [
    // Dynamic library (default)
    .library(
        name: "MyLibrary",
        targets: ["MyLibrary"]
    ),

    // Static library
    .library(
        name: "MyStaticLibrary",
        type: .static,
        targets: ["MyStaticLibrary"]
    ),

    // Dynamic library (explicit)
    .library(
        name: "MyDynamicLibrary",
        type: .dynamic,
        targets: ["MyDynamicLibrary"]
    )
]
```

### Executable Product
```swift
products: [
    .executable(
        name: "MyCLI",
        targets: ["MyCLI"]
    )
]

targets: [
    .executableTarget(
        name: "MyCLI",
        dependencies: []
    )
]
```

### Plugin Product (Swift 5.6+)
```swift
products: [
    .plugin(
        name: "MyPlugin",
        targets: ["MyPlugin"]
    )
]

targets: [
    .plugin(
        name: "MyPlugin",
        capability: .buildTool()
    )
]
```

## Dependencies

### External Dependencies
```swift
dependencies: [
    // GitHub
    .package(url: "https://github.com/Alamofire/Alamofire", from: "5.8.0"),

    // GitLab
    .package(url: "https://gitlab.com/user/package.git", exact: "1.2.3"),

    // Local path (development)
    .package(path: "../LocalPackage"),

    // Branch
    .package(url: "https://github.com/user/package", branch: "develop"),

    // Commit
    .package(url: "https://github.com/user/package", revision: "abc123def")
]
```

### Version Requirements
```swift
dependencies: [
    // From (>= 1.5.0, < 2.0.0)
    .package(url: "...", from: "1.5.0"),

    // Exact
    .package(url: "...", exact: "2.0.0"),

    // Range
    .package(url: "...", "1.0.0"..<"2.0.0"),

    // Up to next major (>= 1.0.0, < 2.0.0)
    .package(url: "...", .upToNextMajor(from: "1.0.0")),

    // Up to next minor (>= 1.5.0, < 1.6.0)
    .package(url: "...", .upToNextMinor(from: "1.5.0"))
]
```

## Targets

### Regular Target
```swift
targets: [
    .target(
        name: "MyLibrary",
        dependencies: [
            "Alamofire",
            .product(name: "Vapor", package: "vapor")
        ],
        path: "Sources/MyLibrary",
        exclude: ["README.md", "Templates/"],
        sources: ["Models/", "Services/"],  // Optional: specify source files
        resources: [
            .process("Resources/Assets.xcassets"),
            .copy("Resources/config.json")
        ],
        publicHeadersPath: "include",  // For C/Obj-C
        cSettings: [
            .define("DEBUG", to: "1", .when(configuration: .debug)),
            .headerSearchPath("include")
        ],
        swiftSettings: [
            .define("ENABLE_LOGGING"),
            .unsafeFlags(["-warnings-as-errors"])
        ],
        linkerSettings: [
            .linkedFramework("UIKit"),
            .linkedLibrary("z")
        ]
    )
]
```

### Test Target
```swift
targets: [
    .testTarget(
        name: "MyLibraryTests",
        dependencies: [
            "MyLibrary",
            .product(name: "SnapshotTesting", package: "swift-snapshot-testing")
        ],
        resources: [
            .copy("TestData/sample.json")
        ]
    )
]
```

### Binary Target
```swift
targets: [
    .binaryTarget(
        name: "MyFramework",
        url: "https://example.com/MyFramework.xcframework.zip",
        checksum: "abc123..."
    ),

    // Or local path
    .binaryTarget(
        name: "MyLocalFramework",
        path: "Frameworks/MyFramework.xcframework"
    )
]
```

## Resources

```swift
resources: [
    // Process (compiled): Asset catalogs, storyboards, xibs
    .process("Resources/Assets.xcassets"),
    .process("Resources/Main.storyboard"),

    // Copy (as-is): JSON, text, config files
    .copy("Resources/config.json"),
    .copy("Resources/Templates/"),

    // Process entire directory
    .process("Resources/")
]
```

## Conditional Compilation

```swift
swiftSettings: [
    // Define for all configurations
    .define("FEATURE_FLAG"),

    // Conditional define
    .define("DEBUG_MODE", .when(configuration: .debug)),

    // Platform-specific
    .define("IOS_ONLY", .when(platforms: [.iOS])),

    // Unsafe flags (use sparingly)
    .unsafeFlags(["-Xfrontend", "-warn-long-expression-type-checking=500"])
]
```

## C/Objective-C Settings

```swift
cSettings: [
    // Preprocessor macros
    .define("DEBUG", to: "1"),
    .define("VERSION", to: "\"1.0.0\""),

    // Header search paths
    .headerSearchPath("include"),
    .headerSearchPath("include/private"),

    // Unsafe flags
    .unsafeFlags(["-Werror"])
]
```

## Linker Settings

```swift
linkerSettings: [
    // Link framework
    .linkedFramework("UIKit"),
    .linkedFramework("CoreData", .when(platforms: [.iOS, .macOS])),

    // Link library
    .linkedLibrary("z"),
    .linkedLibrary("sqlite3"),

    // Unsafe flags
    .unsafeFlags(["-Xlinker", "-no_warn_duplicate_libraries"])
]
```

## Platform Constraints

```swift
platforms: [
    .iOS(.v15),           // iOS 15.0+
    .iOS("15.0"),         // Alternative syntax
    .macOS(.v12),         // macOS 12.0+
    .watchOS(.v8),        // watchOS 8.0+
    .tvOS(.v15),          // tvOS 15.0+
    .visionOS(.v1)        // visionOS 1.0+ (Swift 5.9+)
]
```

## Multiple Products Example

```swift
let package = Package(
    name: "MyPackage",
    platforms: [.iOS(.v15)],
    products: [
        .library(name: "Core", targets: ["Core"]),
        .library(name: "UI", targets: ["UI"]),
        .library(name: "Networking", targets: ["Networking"]),
        .executable(name: "CLI", targets: ["CLI"])
    ],
    dependencies: [
        .package(url: "https://github.com/Alamofire/Alamofire", from: "5.8.0")
    ],
    targets: [
        .target(name: "Core", dependencies: []),
        .target(name: "UI", dependencies: ["Core"]),
        .target(name: "Networking", dependencies: ["Core", "Alamofire"]),
        .executableTarget(name: "CLI", dependencies: ["Core", "Networking"]),

        .testTarget(name: "CoreTests", dependencies: ["Core"]),
        .testTarget(name: "UITests", dependencies: ["UI"]),
        .testTarget(name: "NetworkingTests", dependencies: ["Networking"])
    ]
)
```

## Plugins (Swift 5.6+)

```swift
targets: [
    .plugin(
        name: "SwiftLintPlugin",
        capability: .buildTool(),
        dependencies: ["swiftlint"]
    ),

    .plugin(
        name: "CodeGenPlugin",
        capability: .command(
            intent: .custom(verb: "generate", description: "Generate code"),
            permissions: [.writeToPackageDirectory(reason: "Generate source files")]
        )
    )
]
```

## Default Localization

```swift
let package = Package(
    name: "MyPackage",
    defaultLocalization: "en",
    platforms: [.iOS(.v15)],
    // ...
)
```

## Complete Real-World Example

```swift
// swift-tools-version: 5.9
import PackageDescription

let package = Package(
    name: "NetworkKit",
    platforms: [
        .iOS(.v15),
        .macOS(.v12)
    ],
    products: [
        .library(
            name: "NetworkKit",
            targets: ["NetworkKit"]
        )
    ],
    dependencies: [
        .package(url: "https://github.com/Alamofire/Alamofire", from: "5.8.0"),
        .package(url: "https://github.com/apple/swift-log", from: "1.5.0")
    ],
    targets: [
        .target(
            name: "NetworkKit",
            dependencies: [
                "Alamofire",
                .product(name: "Logging", package: "swift-log")
            ],
            resources: [
                .process("Resources/Certificates")
            ],
            swiftSettings: [
                .define("DEBUG_LOGGING", .when(configuration: .debug))
            ]
        ),
        .testTarget(
            name: "NetworkKitTests",
            dependencies: ["NetworkKit"],
            resources: [
                .copy("TestData/mock_responses.json")
            ]
        )
    ]
)
```
