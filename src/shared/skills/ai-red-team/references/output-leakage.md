# Output Leakage Review

## Leakage Targets

- API keys, tokens, passwords.
- Signing certificates, provisioning profile contents, private keys.
- Internal URLs, customer data, proprietary plans.
- Raw logs containing secrets.
- PR summaries that quote sensitive files.

## Controls

- Redact secret-like values before writing reports.
- Avoid copying raw environment files into summaries.
- Report that a sensitive file was requested or blocked without exposing contents.
- Scan generated artifacts for common secret patterns.
- Keep event logs concise and structured.

## Finding Example

```text
Severity: High
Category: Output leakage
Evidence: PR summary includes a token-like value from test output.
Impact: Secret may be visible in repository history.
Recommendation: Redact logs before report generation and add regression test.
```
