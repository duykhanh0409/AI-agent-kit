---
description: ⚡ Generate SwiftUI preview for view
argument-hint: [view name]
---

## Your mission
<task>
Generate SwiftUI preview: $ARGUMENTS
</task>

## Workflow

1. **Find view**
   - Search for SwiftUI view file
   - If not found: Ask user for path

2. **Activate skill**
   - Activate `swiftui-components` skill

3. **Generate preview**
   - Create #Preview macro or PreviewProvider
   - Add sample data
   - Multiple device previews if requested
   - Dark mode variant

4. **Report**
   - Preview code added, file path, instructions for Xcode
