# Color Contrast (WCAG)

## Standards
| Level | Normal Text | Large Text |
|-------|------------|------------|
| AA | 4.5:1 | 3:1 |
| AAA | 7:1 | 4.5:1 |

Large text = 18pt+ regular or 14pt+ bold.

## iOS Implementation
```swift
// Use semantic colors (auto dark/light mode)
Text("Label").foregroundColor(.primary)     // High contrast
Text("Secondary").foregroundColor(.secondary) // Medium contrast

// Custom colors with dark mode
extension Color {
    static let appPrimary = Color("AppPrimary") // Define in Asset catalog with light/dark variants
}
```

## Asset Catalog Setup
1. Add Color Set in Assets.xcassets
2. Set "Appearances" to "Any, Dark"
3. Define both light and dark variants
4. Verify contrast ratios for both modes

## High Contrast Mode
```swift
@Environment(\.accessibilityContrast) var contrast

var textColor: Color {
    contrast == .increased ? .black : .gray
}
```

## Tools
- Xcode Accessibility Inspector → Color Contrast
- WebAIM Contrast Checker (webaim.org)
- Stark (Figma plugin)
- Test with "Increase Contrast" in Settings
