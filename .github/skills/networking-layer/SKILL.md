---
name: networking-layer
description: iOS networking patterns. Use for REST APIs, URLSession, error handling, retries.
version: 1.0.0
languages: [swift]
---

# Networking Layer Skill

## When to Use
- Build API clients
- Handle network errors gracefully
- Implement retry logic
- Parse JSON with Codable

## URLSession Patterns
Load: references/urlsession-patterns.md

## API Client Architecture
Load: references/api-client-architecture.md

## Error Handling & Retry
Load: references/error-handling-retry.md

## Best Practices
- Use async/await (iOS 15+)
- Codable for JSON parsing
- Generics for reusable clients
- Exponential backoff for retries
