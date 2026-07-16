# Auto Layout Patterns

## NSLayoutAnchor (preferred)
```swift
let label = UILabel()
label.translatesAutoresizingMaskIntoConstraints = false
view.addSubview(label)

NSLayoutConstraint.activate([
    label.topAnchor.constraint(equalTo: view.safeAreaLayoutGuide.topAnchor, constant: 16),
    label.leadingAnchor.constraint(equalTo: view.leadingAnchor, constant: 16),
    label.trailingAnchor.constraint(equalTo: view.trailingAnchor, constant: -16)
])
```

## UIStackView
```swift
let stack = UIStackView(arrangedSubviews: [titleLabel, subtitleLabel, actionButton])
stack.axis = .vertical
stack.spacing = 12
stack.alignment = .fill
stack.distribution = .fill
stack.translatesAutoresizingMaskIntoConstraints = false

view.addSubview(stack)
NSLayoutConstraint.activate([
    stack.centerXAnchor.constraint(equalTo: view.centerXAnchor),
    stack.centerYAnchor.constraint(equalTo: view.centerYAnchor),
    stack.widthAnchor.constraint(equalTo: view.widthAnchor, multiplier: 0.8)
])
```

## Priority & Hugging
```swift
titleLabel.setContentHuggingPriority(.required, for: .vertical)
descriptionLabel.setContentCompressionResistancePriority(.defaultLow, for: .vertical)
```

## Tips
- Always set translatesAutoresizingMaskIntoConstraints = false
- Use safeAreaLayoutGuide for top/bottom
- Prefer UIStackView over manual constraints
- Use constraint priorities to resolve ambiguity
