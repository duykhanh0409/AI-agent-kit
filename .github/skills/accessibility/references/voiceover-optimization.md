# VoiceOver Optimization

## SwiftUI
```swift
Image("profile")
    .accessibilityLabel("Profile picture of \(user.name)")
    .accessibilityHint("Double tap to view full profile")

Button(action: { toggleFavorite() }) {
    Image(systemName: isFavorite ? "heart.fill" : "heart")
}
.accessibilityLabel(isFavorite ? "Remove from favorites" : "Add to favorites")

// Group elements
VStack {
    Text(item.name)
    Text(item.price)
}
.accessibilityElement(children: .combine)

// Hide decorative elements
Image("decorative-line")
    .accessibilityHidden(true)
```

## UIKit
```swift
imageView.accessibilityLabel = "Profile picture"
imageView.accessibilityTraits = .image
button.accessibilityHint = "Opens settings"
view.isAccessibilityElement = true

// Post announcements
UIAccessibility.post(notification: .announcement, argument: "Item added to cart")
```

## Best Practices
- Every interactive element needs a label
- Use hints for non-obvious actions
- Group related elements with .combine
- Hide purely decorative elements
- Test with VoiceOver enabled
