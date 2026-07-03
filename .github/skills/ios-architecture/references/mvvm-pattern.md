# MVVM Pattern

## Model-View-ViewModel Structure

### Model
```swift
struct User: Identifiable, Codable {
    let id: UUID
    let name: String
    let email: String
}
```

### ViewModel (Combine)
```swift
import Combine

class UserListViewModel: ObservableObject {
    @Published var users: [User] = []
    @Published var isLoading = false
    @Published var errorMessage: String?

    private let repository: UserRepository
    private var cancellables = Set<AnyCancellable>()

    init(repository: UserRepository = UserRepositoryImpl()) {
        self.repository = repository
    }

    func fetchUsers() {
        isLoading = true
        errorMessage = nil

        repository.getUsers()
            .receive(on: DispatchQueue.main)
            .sink { [weak self] completion in
                self?.isLoading = false
                if case .failure(let error) = completion {
                    self?.errorMessage = error.localizedDescription
                }
            } receiveValue: { [weak self] users in
                self?.users = users
            }
            .store(in: &cancellables)
    }

    func deleteUser(at indexSet: IndexSet) {
        users.remove(atOffsets: indexSet)
    }
}
```

### ViewModel (Async/Await)
```swift
@MainActor
class UserListViewModel: ObservableObject {
    @Published var users: [User] = []
    @Published var isLoading = false
    @Published var errorMessage: String?

    private let repository: UserRepository

    init(repository: UserRepository = UserRepositoryImpl()) {
        self.repository = repository
    }

    func fetchUsers() async {
        isLoading = true
        errorMessage = nil

        do {
            users = try await repository.getUsers()
        } catch {
            errorMessage = error.localizedDescription
        }

        isLoading = false
    }
}
```

### SwiftUI View
```swift
struct UserListView: View {
    @StateObject private var viewModel = UserListViewModel()

    var body: some View {
        NavigationView {
            Group {
                if viewModel.isLoading {
                    ProgressView()
                } else if let error = viewModel.errorMessage {
                    Text("Error: \(error)")
                } else {
                    userList
                }
            }
            .navigationTitle("Users")
            .task {
                await viewModel.fetchUsers()
            }
        }
    }

    private var userList: some View {
        List {
            ForEach(viewModel.users) { user in
                UserRow(user: user)
            }
            .onDelete { indexSet in
                viewModel.deleteUser(at: indexSet)
            }
        }
    }
}
```

### UIKit View
```swift
class UserListViewController: UIViewController {
    private let viewModel: UserListViewModel
    private var cancellables = Set<AnyCancellable>()
    private let tableView = UITableView()

    init(viewModel: UserListViewModel) {
        self.viewModel = viewModel
        super.init(nibName: nil, bundle: nil)
    }

    override func viewDidLoad() {
        super.viewDidLoad()
        setupUI()
        bindViewModel()
        viewModel.fetchUsers()
    }

    private func bindViewModel() {
        viewModel.$users
            .receive(on: DispatchQueue.main)
            .sink { [weak self] _ in
                self?.tableView.reloadData()
            }
            .store(in: &cancellables)

        viewModel.$isLoading
            .receive(on: DispatchQueue.main)
            .sink { [weak self] isLoading in
                isLoading ? self?.showLoading() : self?.hideLoading()
            }
            .store(in: &cancellables)
    }
}
```

## Testing ViewModels

```swift
import XCTest
@testable import MyApp

class UserListViewModelTests: XCTestCase {
    var sut: UserListViewModel!
    var mockRepository: MockUserRepository!

    override func setUp() {
        mockRepository = MockUserRepository()
        sut = UserListViewModel(repository: mockRepository)
    }

    func testFetchUsersSuccess() async {
        // Given
        let expectedUsers = [User(id: UUID(), name: "John", email: "john@example.com")]
        mockRepository.usersToReturn = expectedUsers

        // When
        await sut.fetchUsers()

        // Then
        XCTAssertEqual(sut.users.count, 1)
        XCTAssertEqual(sut.users.first?.name, "John")
        XCTAssertFalse(sut.isLoading)
        XCTAssertNil(sut.errorMessage)
    }
}
```
