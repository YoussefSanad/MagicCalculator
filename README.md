# Magic Calculator

A magic trick calculator app that looks identical to the iOS calculator while secretly storing typed numbers and forcing today's date when 4+ multiplications are used.

## Features

- **iOS-Identical Design**: Exact match of iOS calculator appearance
- **Fully Functional Calculator**: All basic operations work correctly
- **Secret Memory**: Silently stores every number the spectator types
- **Memory Notification**: When you exit the app, receive a notification with all stored numbers
- **Date Force**: When 4+ multiplication operations are used, displays today's date in DDMMYYYY format

## Installation & Setup

### Prerequisites

- Node.js (v18 or higher) - Download from [nodejs.org](https://nodejs.org/)
- An Android phone with Expo Go app installed

### Steps

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npx expo start
   ```

3. **Run on Your Phone**
   - Install "Expo Go" app from Google Play Store
   - Scan the QR code shown in your terminal
   - The app will load on your phone

## Testing the Features

### Test 1: Basic Calculator
1. Open the app
2. Try basic calculations: `5 + 3 =` should show `8`
3. Try all operations: +, -, ×, ÷
4. Clear button should reset to 0

### Test 2: Memory & Notification
1. Type: `5 + 3 =`
2. Press home button (or switch apps)
3. Check notification - should show: "5, 3"
4. Reopen app
5. Type: `10 - 2 =`
6. Press home again
7. Check notification - should show: "10, 2" (previous memory cleared)

### Test 3: Date Force
1. Open the app
2. Type: `2 × 3 × 4 × 5 =`
3. Should display today's date in DDMMYYYY format (e.g., "13012026" for Jan 13, 2026)
4. Clear and try: `2 × 3 × 4 =` (only 3 multiplications)
5. Should show actual result: `24`

## Building APK for Production

To build an APK you can install directly on Android:

```bash
# Build APK
npx expo build:android -t apk
```

Or use EAS Build (newer method):

```bash
# Install EAS CLI
npm install -g eas-cli

# Login to Expo account (create free account if needed)
eas login

# Configure build
eas build:configure

# Build APK
eas build --platform android --profile preview
```

The APK will be downloadable from the Expo dashboard.

## Project Structure

```
MagicCalculator/
├── src/
│   ├── components/          # UI components
│   │   ├── Calculator.tsx   # Main calculator
│   │   ├── Display.tsx      # Result display
│   │   └── CalculatorButton.tsx  # Button component
│   ├── hooks/              # Custom hooks
│   │   ├── useCalculator.ts      # Calculator logic
│   │   ├── useMemoryStore.ts     # Memory tracking
│   │   └── useNotification.ts    # Notification system
│   ├── utils/              # Utility functions
│   │   ├── calculatorEngine.ts   # Math operations
│   │   ├── dateForce.ts          # Date forcing logic
│   │   └── iosTheme.ts           # iOS styling
│   └── types/              # TypeScript types
│       └── calculator.types.ts
├── App.tsx                 # Entry point
└── app.json               # Expo configuration
```

## How It Works

### Memory System
- Every number typed is stored in an array
- When you press "=", the memory is preserved
- When the app goes to background, a notification is sent
- Memory resets after each "=" press

### Date Force
- Tracks the number of × operations in a calculation
- When "=" is pressed with 4+ multiplications, displays today's date
- Uses same animation as normal results (completely invisible)
- Resets multiplication count after each "="

### Notification
- Silent notification (no sound)
- Only appears in notification tray
- Shows comma-separated list of numbers
- Auto-clears when app reopens

## Performance Tips

1. **During Performance**
   - Keep phone in Do Not Disturb mode to prevent other notifications
   - Check notification discreetly (swipe down notification shade)
   - Practice smooth transitions between calculations

2. **Spectator Management**
   - Hand them the phone with calculator open
   - Let them do the calculations themselves
   - Retrieve phone naturally after the force

3. **Classic Routines**
   - Date force → Newspaper prediction
   - Memory reveal → "Which hand" or multiple card selections
   - Combined → Date + multiple numbers for complex predictions

## Troubleshooting

**App won't load:**
- Make sure you're on same WiFi network as computer
- Try `npx expo start --tunnel` for internet-based connection

**Notification not showing:**
- Grant notification permissions when prompted
- Check Android notification settings for "Calculator"

**Date force not working:**
- Make sure you use ×  (multiplication) at least 4 times
- Example: `1 × 1 × 1 × 1 =` (works with any numbers)

**Build fails:**
- Run `npx expo prebuild --clean`
- Delete node_modules and run `npm install` again

## License

Created for magicians. Use responsibly for entertainment purposes only.
