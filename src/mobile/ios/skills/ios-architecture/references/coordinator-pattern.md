# Coordinator Pattern

## Protocol Definition

```swift
protocol Coordinator: AnyObject {
    var childCoordinators: [Coordinator] { get set }
    var navigationController: UINavigationController { get set }

    func start()
}

extension Coordinator {
    func addChild(_ coordinator: Coordinator) {
        childCoordinators.append(coordinator)
    }

    func removeChild(_ coordinator: Coordinator) {
        childCoordinators.removeAll { $0 === coordinator }
    }
}
```

## App Coordinator

```swift
class AppCoordinator: Coordinator {
    var childCoordinators: [Coordinator] = []
    var navigationController: UINavigationController

    init(navigationController: UINavigationController) {
        self.navigationController = navigationController
    }

    func start() {
        if UserDefaults.standard.bool(forKey: "isLoggedIn") {
            showMainFlow()
        } else {
            showAuthFlow()
        }
    }

    private func showAuthFlow() {
        let authCoordinator = AuthCoordinator(navigationController: navigationController)
        authCoordinator.delegate = self
        addChild(authCoordinator)
        authCoordinator.start()
    }

    private func showMainFlow() {
        let mainCoordinator = MainCoordinator(navigationController: navigationController)
        addChild(mainCoordinator)
        mainCoordinator.start()
    }
}

extension AppCoordinator: AuthCoordinatorDelegate {
    func authCoordinatorDidFinish(_ coordinator: AuthCoordinator) {
        removeChild(coordinator)
        showMainFlow()
    }
}
```

## Feature Coordinator

```swift
protocol AuthCoordinatorDelegate: AnyObject {
    func authCoordinatorDidFinish(_ coordinator: AuthCoordinator)
}

class AuthCoordinator: Coordinator {
    var childCoordinators: [Coordinator] = []
    var navigationController: UINavigationController
    weak var delegate: AuthCoordinatorDelegate?

    init(navigationController: UINavigationController) {
        self.navigationController = navigationController
    }

    func start() {
        showLogin()
    }

    private func showLogin() {
        let viewModel = LoginViewModel()
        viewModel.coordinator = self
        let loginVC = LoginViewController(viewModel: viewModel)
        navigationController.setViewControllers([loginVC], animated: false)
    }

    func showSignup() {
        let viewModel = SignupViewModel()
        viewModel.coordinator = self
        let signupVC = SignupViewController(viewModel: viewModel)
        navigationController.pushViewController(signupVC, animated: true)
    }

    func didFinishAuth() {
        delegate?.authCoordinatorDidFinish(self)
    }
}
```

## ViewModel Integration

```swift
class LoginViewModel {
    weak var coordinator: AuthCoordinator?

    func loginButtonTapped(email: String, password: String) async {
        do {
            try await authService.login(email: email, password: password)
            coordinator?.didFinishAuth()
        } catch {
            // Handle error
        }
    }

    func signupButtonTapped() {
        coordinator?.showSignup()
    }
}
```

## Deep Linking

```swift
extension AppCoordinator {
    func handle(deepLink: DeepLink) {
        switch deepLink {
        case .profile(let userID):
            showProfile(userID: userID)
        case .product(let productID):
            showProduct(productID: productID)
        case .resetPassword(let token):
            showResetPassword(token: token)
        }
    }

    private func showProfile(userID: String) {
        // Navigate to main flow if needed
        if !(childCoordinators.last is MainCoordinator) {
            showMainFlow()
        }

        // Ask MainCoordinator to show profile
        if let mainCoordinator = childCoordinators.last as? MainCoordinator {
            mainCoordinator.showProfile(userID: userID)
        }
    }
}
```

## Scene Delegate Setup

```swift
class SceneDelegate: UIResponder, UIWindowSceneDelegate {
    var window: UIWindow?
    var appCoordinator: AppCoordinator?

    func scene(_ scene: UIScene, willConnectTo session: UISceneSession, options connectionOptions: UIScene.ConnectionOptions) {
        guard let windowScene = (scene as? UIWindowScene) else { return }

        let navigationController = UINavigationController()
        appCoordinator = AppCoordinator(navigationController: navigationController)
        appCoordinator?.start()

        window = UIWindow(windowScene: windowScene)
        window?.rootViewController = navigationController
        window?.makeKeyAndVisible()
    }

    func scene(_ scene: UIScene, openURLContexts URLContexts: Set<UIOpenURLContext>) {
        guard let url = URLContexts.first?.url,
              let deepLink = DeepLink(url: url) else { return }
        appCoordinator?.handle(deepLink: deepLink)
    }
}
```

## Benefits

- **Decoupled navigation**: ViewControllers don't know about each other
- **Reusable flows**: Auth flow can be reused in multiple contexts
- **Testable**: Navigation logic isolated and mockable
- **Deep linking**: Centralized URL handling
