# Dynamic Type Support

## SwiftUI
```swift
// Automatic with system fonts
Text("Title").font(.title)
Text("Body").font(.body)

// Custom fonts with scaling
@ScaledMetric var iconSize = 24.0
Image(systemName: "star").frame(width: iconSize, height: iconSize)

// Limit scaling range
@ScaledMetric(relativeTo: .body) var padding = 16.0
```

## UIKit
```swift
label.font = UIFont.preferredFont(forTextStyle: .body)
label.adjustsFontForContentSizeCategory = true
label.numberOfLines = 0  // Allow wrapping

// Custom font with scaling
let customFont = UIFont(name: "CustomFont", size: 17)!
label.font = UIFontMetrics(forTextStyle: .body).scaledFont(for: customFont)
```

## Layout Considerations
```swift
// Use scroll views for large text
// Avoid fixed heights on text containers
// Test with largest accessibility size
// Use .minimumScaleFactor for constrained spaces
Text("Price").minimumScaleFactor(0.5)
```

## Testing
- Settings → Accessibility → Larger Text
- Test with AX1-AX5 sizes
- Verify no text truncation at largest size
- Check layout doesn't break
