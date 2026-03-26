---
name: ios-debugging
description: iOS debugging with LLDB, Instruments, and crash log analysis
version: 1.0.0
languages: [swift, objective-c]
platforms: [ios, macos]
tags: [debugging, lldb, instruments, crash-logs, profiling]
---

# iOS Debugging Skill

Master iOS debugging tools and techniques.

## Quick Fixes

| Issue | Tool | Command |
|-------|------|---------|
| EXC_BAD_ACCESS | Zombie Objects | Edit Scheme → Diagnostics → Enable Zombie Objects |
| Memory leak | Instruments | Leaks template |
| UI freeze | Instruments | Time Profiler |
| Crash on launch | LLDB | `bt` (backtrace) |
| Network issue | Instruments | Network template |

## LLDB Essentials

**Breakpoint commands:**
```lldb
(lldb) b viewDidLoad                    # Break on method
(lldb) b ViewController.swift:42        # Break on line
(lldb) b -n viewDidLoad                 # Break on all viewDidLoad
(lldb) breakpoint list                  # List all breakpoints
(lldb) breakpoint delete 1              # Delete breakpoint 1
```

**Inspecting variables:**
```lldb
(lldb) po user                          # Print object
(lldb) p user.name                      # Print value
(lldb) frame variable                   # Show all variables
(lldb) expression user.name = "New"     # Modify value
```

**Navigation:**
```lldb
(lldb) bt                               # Backtrace
(lldb) frame select 2                   # Select frame 2
(lldb) thread list                      # List all threads
```

## Instruments Quick Start

**Launch:** Xcode → Product → Profile (⌘I)

**Templates:**
- **Time Profiler**: CPU usage, hot spots
- **Allocations**: Memory usage, live objects
- **Leaks**: Memory leaks detection
- **Network**: HTTP requests, bandwidth
- **Core Data**: Fetch performance

## Crash Log Analysis

**Get crash logs:**
- Xcode → Window → Devices and Simulators → View Device Logs
- `~/Library/Logs/DiagnosticReports/`

**Symbolicate:**
```bash
# Automatic in Xcode
# Manual:
symbolicatecrash crash.log MyApp.app.dSYM > symbolicated.crash
```

## Common Issues

**Retain cycles:**
```swift
// Bad
closure { self.property = value }

// Good
closure { [weak self] in self?.property = value }
```

**Thread safety:**
```swift
// UI updates must be on main thread
DispatchQueue.main.async {
    self.label.text = "Updated"
}
```

## Reference Files

- `references/lldb-commands.md` - Comprehensive LLDB guide
- `references/instruments-profiling.md` - Performance profiling
- `references/crash-log-analysis.md` - Crash debugging
