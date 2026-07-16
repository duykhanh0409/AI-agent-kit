# Screenshot Requirements

## Required Sizes (2024)
| Device | Size (px) | Required |
|--------|-----------|----------|
| iPhone 6.9" (16 Pro Max) | 1320 x 2868 | Yes |
| iPhone 6.7" (15 Plus) | 1290 x 2796 | Yes |
| iPhone 6.5" (11 Pro Max) | 1242 x 2688 | Optional |
| iPhone 5.5" (8 Plus) | 1242 x 2208 | Optional |
| iPad Pro 13" | 2048 x 2732 | If universal |
| iPad Pro 11" | 1668 x 2388 | If universal |

## Rules
- 2-10 screenshots per device size
- First 3 screenshots most important (visible in search)
- No device frames required (Apple adds automatically)
- Can reuse 6.7" for 6.5" if aspect ratio matches
- Localize screenshots for each supported language

## Automation
```bash
# Fastlane snapshot
fastlane snapshot run
# Generates screenshots for all configured devices/languages

# Frameit (add device frames)
fastlane frameit
```

## Tips
- Show key features in first 3 screenshots
- Use app previews (video) for complex features
- Include captions/text overlays
- Test in dark mode variant too
