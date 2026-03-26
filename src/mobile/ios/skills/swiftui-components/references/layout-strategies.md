# Layout Strategies

## Stack-Based Layouts
```swift
VStack(alignment: .leading, spacing: 12) {
    HStack {
        Image(systemName: "person.circle")
        Text("Username")
        Spacer()
        Text("Online").foregroundColor(.green)
    }
    Divider()
    Text("Bio text here")
}
.padding()
```

## LazyGrid (iOS 14+)
```swift
let columns = [GridItem(.adaptive(minimum: 150), spacing: 16)]

LazyVGrid(columns: columns, spacing: 16) {
    ForEach(items) { item in
        ItemCard(item: item)
    }
}
```

## GeometryReader (use sparingly)
```swift
GeometryReader { geo in
    HStack(spacing: 0) {
        sidebar.frame(width: geo.size.width * 0.3)
        content.frame(width: geo.size.width * 0.7)
    }
}
```

## ScrollView + LazyVStack
```swift
ScrollView {
    LazyVStack(spacing: 8) {
        ForEach(items) { item in
            ItemRow(item: item)
        }
    }
    .padding()
}
```

## Layout Protocol (iOS 16+)
```swift
struct FlowLayout: Layout {
    func sizeThatFits(proposal: ProposedViewSize, subviews: Subviews, cache: inout ()) -> CGSize {
        // Calculate wrapped size
    }
    func placeSubviews(in bounds: CGRect, proposal: ProposedViewSize, subviews: Subviews, cache: inout ()) {
        // Place with wrapping
    }
}
```
