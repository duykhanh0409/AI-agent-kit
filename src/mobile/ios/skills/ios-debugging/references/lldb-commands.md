# LLDB Commands Reference

## Breakpoints

### Setting Breakpoints
```lldb
# Function name
(lldb) b viewDidLoad
(lldb) breakpoint set --name viewDidLoad

# File and line
(lldb) b ViewController.swift:42
(lldb) breakpoint set --file ViewController.swift --line 42

# All methods with name (across classes)
(lldb) b -n viewDidLoad
(lldb) breakpoint set --name viewDidLoad --shlib MyApp

# Regex
(lldb) rb '^User.*init'
(lldb) breakpoint set --func-regex '^User.*init'

# Conditional
(lldb) breakpoint set --name fetchUser --condition 'userId == "123"'

# One-shot (auto-delete after hit)
(lldb) breakpoint set --one-shot true --name processData
```

### Managing Breakpoints
```lldb
(lldb) breakpoint list                  # List all
(lldb) breakpoint disable 1             # Disable breakpoint 1
(lldb) breakpoint enable 1              # Enable breakpoint 1
(lldb) breakpoint delete 1              # Delete breakpoint 1
(lldb) breakpoint delete                # Delete all

# Breakpoint commands (auto-execute)
(lldb) breakpoint command add 1
> po user
> continue
> DONE
```

## Inspecting Data

### Print Commands
```lldb
# Print object (calls description)
(lldb) po user
(lldb) expression -O -- user

# Print value (raw data)
(lldb) p user.name
(lldb) print user.name

# Print with type
(lldb) p/t 42                           # Binary
(lldb) p/x 42                           # Hexadecimal
(lldb) p/d 0x2A                         # Decimal

# Frame variables (local scope)
(lldb) frame variable
(lldb) fr v
(lldb) fr v -O user                     # Print object
```

### Modifying Values
```lldb
# Change variable
(lldb) expression user.name = "John Doe"
(lldb) expr user.isActive = true

# Call method
(lldb) expression user.validate()
(lldb) po user.getFullName()

# Create object
(lldb) expression let newUser = User(id: "456", name: "Jane")
(lldb) po newUser
```

## Navigation

### Stack Traces
```lldb
# Backtrace (call stack)
(lldb) bt
(lldb) thread backtrace

# All threads
(lldb) thread backtrace all

# Select frame
(lldb) frame select 2
(lldb) f 2

# Up/down in stack
(lldb) up
(lldb) down
```

### Thread Management
```lldb
# List threads
(lldb) thread list

# Select thread
(lldb) thread select 2
(lldb) t 2

# Step over
(lldb) next
(lldb) n

# Step into
(lldb) step
(lldb) s

# Step out
(lldb) finish

# Continue
(lldb) continue
(lldb) c
```

## Advanced Debugging

### Watchpoints (Data Breakpoints)
```lldb
# Watch variable changes
(lldb) watchpoint set variable user.name
(lldb) w s v user.name

# Watch memory address
(lldb) watchpoint set expression -- &user.isActive

# List watchpoints
(lldb) watchpoint list

# Delete
(lldb) watchpoint delete 1
```

### Memory Inspection
```lldb
# Read memory
(lldb) memory read 0x7fff5fbff7a0
(lldb) x 0x7fff5fbff7a0

# Read as specific type
(lldb) memory read --size 4 --format x --count 8 0x7fff5fbff7a0

# Find pattern
(lldb) memory find --string "user" 0x7fff00000000 0x7fff99999999
```

### Register Inspection
```lldb
# Read registers
(lldb) register read
(lldb) register read rax rbx

# Write register
(lldb) register write rax 0x42
```

## Swift Debugging

### Type Lookup
```lldb
# Get type info
(lldb) type lookup User
(lldb) image lookup -t User

# Find Swift mangled name
(lldb) image lookup -rn MyApp.User
```

### Module Import
```lldb
# Import module for debugging
(lldb) expression import UIKit
(lldb) expr @import UIKit
```

## Custom Commands

### .lldbinit Setup
Create `~/.lldbinit`:
```
# Custom aliases
command alias pvc expression -l objc -O -- [[[UIApplication sharedApplication] keyWindow] rootViewController]
command alias pdebug expression -l swift -- print("Debug: \($0)")

# Always show thread names
settings set thread-format "thread #${thread.index}: tid = ${thread.id%tid}{, ${frame.pc}}{, name = '${thread.name}'}\n"
```

### Breakpoint Scripts
```lldb
(lldb) breakpoint command add 1
> script print("Hit breakpoint at:", lldb.frame.GetLineEntry().GetLine())
> continue
> DONE
```

## Debugging Scenarios

### Finding Retain Cycles
```lldb
(lldb) po self
(lldb) expression -l objc -O -- [self _shortMethodDescription]
(lldb) expression -l objc -- (void)NSLog(@"%@", [self valueForKey:@"delegate"])
```

### UI Debugging
```lldb
# Find view controller hierarchy
(lldb) po [[UIApplication sharedApplication] keyWindow].rootViewController

# Recursively describe view
(lldb) po view.recursiveDescription()

# Flash view on screen
(lldb) expr -l swift -- import UIKit
(lldb) expr -l swift -- CATransaction.flush()
```

### Network Debugging
```lldb
# Break on all network calls
(lldb) breakpoint set --name URLSession.dataTask
(lldb) b -n 'URLSession.dataTask(with:completionHandler:)'
```

## Performance Tips

1. Use `frame variable` instead of `po` for better performance
2. Disable breakpoints instead of deleting them
3. Use conditional breakpoints to reduce hits
4. Leverage breakpoint commands for automation
5. Create `.lldbinit` aliases for frequent commands
