# View Controller Lifecycle

## Lifecycle Order
```
init → loadView → viewDidLoad → viewWillAppear → viewDidAppear
→ viewWillDisappear → viewDidDisappear → deinit
```

## Common Patterns
```swift
class ProfileViewController: UIViewController {
    override func viewDidLoad() {
        super.viewDidLoad()
        setupUI()       // One-time setup
        setupBindings() // Data bindings
    }

    override func viewWillAppear(_ animated: Bool) {
        super.viewWillAppear(animated)
        fetchData()     // Refresh data each appearance
    }

    override func viewDidLayoutSubviews() {
        super.viewDidLayoutSubviews()
        // Update frames for manual layout
        gradientLayer.frame = view.bounds
    }

    deinit {
        NotificationCenter.default.removeObserver(self)
    }
}
```

## Tips
- viewDidLoad: Setup UI, constraints, observers
- viewWillAppear: Refresh data, update navigation bar
- viewDidLayoutSubviews: Manual frame calculations
- Always call super for all lifecycle methods
- Remove observers in deinit
