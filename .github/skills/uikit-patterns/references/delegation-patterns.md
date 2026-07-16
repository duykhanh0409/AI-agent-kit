# Delegation Patterns

## Protocol-Delegate
```swift
protocol ProfileDelegate: AnyObject {
    func profileDidUpdate(_ profile: Profile)
    func profileDidFail(with error: Error)
}

class ProfileService {
    weak var delegate: ProfileDelegate?

    func fetchProfile() {
        // On success:
        delegate?.profileDidUpdate(profile)
        // On error:
        delegate?.profileDidFail(with: error)
    }
}

class ProfileVC: UIViewController, ProfileDelegate {
    let service = ProfileService()

    override func viewDidLoad() {
        super.viewDidLoad()
        service.delegate = self
    }

    func profileDidUpdate(_ profile: Profile) {
        // Update UI
    }

    func profileDidFail(with error: Error) {
        // Show error
    }
}
```

## UITableViewDelegate
```swift
extension ProfileVC: UITableViewDelegate, UITableViewDataSource {
    func tableView(_ tableView: UITableView, numberOfRowsInSection section: Int) -> Int {
        items.count
    }

    func tableView(_ tableView: UITableView, cellForRowAt indexPath: IndexPath) -> UITableViewCell {
        let cell = tableView.dequeueReusableCell(withIdentifier: "Cell", for: indexPath)
        cell.textLabel?.text = items[indexPath.row].title
        return cell
    }

    func tableView(_ tableView: UITableView, didSelectRowAt indexPath: IndexPath) {
        tableView.deselectRow(at: indexPath, animated: true)
    }
}
```

## Tips
- Always use `weak var delegate` to avoid retain cycles
- Conform delegate protocol to AnyObject
- Use closures as alternative for simple callbacks
