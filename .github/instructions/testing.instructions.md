---
name: "iOS Testing Standards"
description: "Rules for XCTest, XCUITest, regression tests, and verification."
applyTo: "**/*Tests.swift,**/*UITests.swift,**/Tests/**/*.swift,**/*.swift"
---

# iOS Testing Standards

- Prefer XCTest for unit and integration tests, XCUITest for critical user flows.
- Use Arrange-Act-Assert structure.
- Name tests as `testAction_condition_expectedResult`.
- Test success, error, empty, nil, cancellation, and boundary states where relevant.
- Mock at system boundaries: network, persistence, clock, location, notification, analytics, and keychain.
- Avoid flaky sleeps. Use expectations, predicates, deterministic schedulers, or async XCTest APIs.
- Do not skip or weaken failing tests to make CI green.
- For bug fixes, add a regression test when the behavior is testable.
- Prefer targeted test runs while iterating, then run the impacted suite before delivery.
