# Rumbleground – App Store Connect

Everything to paste into App Store Connect (My Apps → + → New App).

## New App
- Platform: iOS
- Name: Rumbleground
- Primary language: English (U.S.)
- Bundle ID: com.gcpension.rumbleground
- SKU: rumbleground-001

## App Information
- Subtitle (30): Hero brawls with friends
- Category: Games → Action. Secondary: Games → Arcade
- Content rights: does not use third-party content that needs rights (fonts are OFL, models made in Meshy, animations from Mixamo)
- Age rating questionnaire: Cartoon or Fantasy Violence = Infrequent/Mild; everything else = None. No unrestricted web access, no user-generated content shared publicly beyond player names. Expected result: 9+
- Privacy Policy URL: https://krav-hadgalim.web.app/privacy.html

## Pricing
- Free. Availability: all countries.

## Version 1.0
- Promotional text (170): New: duel-style fights, soccer and basketball arenas, and friends rooms. Pick a hero and jump in!
- Description:

Rumbleground is a fast team brawler for your phone.

Pick a hero, team up and fight in short matches:
• Capture the Flag – grab the enemy flag and bring it home
• Soccer and Basketball – with every hero power still on
• Brawl (Knockout) – no respawns, best of three

Features
• Unique heroes, each with a signature move and unlockable powers
• Real fights: block, dodge, heavy hits and aimed shots
• Play online with real players or invite friends with a link
• Leagues, missions and hero progression
• Portrait or landscape, several camera angles
• Many languages, including Hebrew

- Keywords (100): brawl,arena,heroes,capture the flag,team,multiplayer,pvp,battle,soccer,basketball,friends
- Support URL: https://krav-hadgalim.web.app/privacy.html
- Marketing URL: https://krav-hadgalim.web.app
- Copyright: 2026 Guy Chapany

## Screenshots
- Required size: 6.9" iPhone, 1290 × 2796 (portrait). 3–5 images.
- Take them on the iPhone during play, send them to Claude, and they get resized to the right size.

## App Privacy (nutrition label)
- Data collected: Yes
  - Identifiers → User ID (anonymous Firebase ID): App Functionality, Analytics. Not linked to identity. No tracking.
  - Usage Data → Product Interaction: Analytics. Not linked to identity. No tracking.
  - Diagnostics → Performance Data (frame rate): App Functionality. Not linked to identity. No tracking.
  - User Content → Other (player name in online matches): App Functionality. Not linked to identity. No tracking.
- Tracking: No

## App Review Information
- Sign-in required: No
- Notes: "Free game, no account needed. Tap Play to start a match against bots, or Online for real players. Online play uses Firebase (anonymous sign-in)."
- Contact: Guy Chapany, guychapany@gmail.com, +972 50-981-1826

## Export compliance
- Already answered in the app (ITSAppUsesNonExemptEncryption = NO), so no questions per build.

## Build pipeline (no Mac needed)
GitHub Actions workflow `.github/workflows/ios.yml` builds on a macOS runner.
Without keys it only builds for the simulator. With these 4 repository secrets it signs and uploads to TestFlight on every push to main:
- `APPLE_TEAM_ID` – developer.apple.com → Account → Membership details → Team ID
- `ASC_KEY_ID`, `ASC_ISSUER_ID`, `ASC_KEY_P8` – App Store Connect → Users and Access → Integrations → App Store Connect API → Team Keys → + (Access: App Manager). Download the .p8 once; paste its full text as `ASC_KEY_P8`.
