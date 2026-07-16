---
name: "iOS Testing Standards"
description: "Rules for XCTest, XCUITest, regression tests, and verification."
applyTo: "**/*Tests.swift,**/*UITests.swift,**/Tests/**/*.swift,**/*.swift"
---

# iOS Testing Standards

- Prefer the target repo's current testing stack. For new company iOS tests, prefer Swift Testing when the repo supports it; keep XCTest for existing unmigrated areas and XCUITest for critical user flows.
- Use Arrange-Act-Assert structure.
- Name tests as `testAction_condition_expectedResult`.
- If the target repo uses a different naming convention such as `<methodUnderTest>_<scenario>_<expectedResult>`, follow the target repo.
- Test success, error, empty, nil, cancellation, and boundary states where relevant.
- Mock at system boundaries: network, persistence, clock, location, notification, analytics, and keychain.
- Add or update unit tests when ViewModel, UseCase, Repository, Router, or other non-View logic changes.
- Every newly added UseCase or Repository should have direct unit coverage unless the user explicitly accepts a gap.
- Avoid flaky sleeps. Use expectations, predicates, deterministic schedulers, or async XCTest APIs.
- Do not skip or weaken failing tests to make CI green.
- For bug fixes, add a regression test when the behavior is testable.
- Prefer targeted test runs while iterating, then run the impacted suite before delivery.
- Before final delivery, state what build/test command was run, or why it could not be run in the current environment.
