# EventHub App

[![Expo SDK 58](https://img.shields.io/badge/Expo%20SDK-58-000020?logo=expo&logoColor=white)](https://docs.expo.dev/versions/v58.0.0/)
[![React Native 0.88](https://img.shields.io/badge/React%20Native-0.88-61DAFB?logo=react&logoColor=black)](https://reactnative.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)

**EventHub** is a cross-platform mobile event discovery and ticket booking application built with **Expo SDK 58**, **React Native**, **Expo Router**, **TypeScript**, and **Zustand**.

---

## Features

- **Splash & Onboarding:** Branded splash screen and 3-step onboarding carousel persisted with `AsyncStorage`.
- **Authentication Flow:** Sign In, Sign Up, Reset Password (with validation), and 4-digit OTP Verification with live resend countdown timer.
- **Explore (Home):**
  - Rounded primary header with interactive location selector, notification badge, and search bar.
  - Overlapping category filter pills (`Sports`, `Music`, `Food`, `Art`, `Film`) synced with event lists.
  - Horizontal **Upcoming Events** cards, **Invite your friends** banner, and **Nearby You** list.
  - Slide-out **Side Drawer Menu** with quick navigation and Pro membership upgrade.
- **Search & Advanced Filters:** Real-time search by title/location/category, plus a bottom-sheet **Filter** modal with circular categories, date picker, location selector, and interactive price range histogram.
- **Interactive Map View:** `react-native-maps` integration with category markers, top search bar, GPS recenter button, category chips, and synced bottom event carousel.
- **Event Details & Booking:**
  - Floating attendee pill (`+Going` + `Invite`), bookmark toggle, follow organizer toggle, expandable description, and **Share with friends** bottom sheet.
  - **Ticket Booking Modal** with quantity selector and live total calculation.
- **Events & Calendar:** Segmented `UPCOMING` / `PAST EVENTS` tabs, calendar strip view, and empty state with explore CTA.
- **Create Event:** Center FAB (`+`) opens a form to publish new events directly into the app state.
- **Profile & Organizer Pages:**
  - **My Profile:** Editable name/bio, customizable color-coded **Interests**, booked tickets overview, and saved bookmarks.
  - **Organizer Profile:** `ABOUT`, `EVENT`, and `REVIEWS` tabs with live follow toggle.
- **Notifications & Invite Friends:** Interactive Accept/Reject invite actions, mark-all-read/clear-all menu, empty notification state, and multi-select friend invitation sheet.

---

## Tech Stack

- **Framework:** [Expo SDK 58](https://expo.dev/) (`expo-router` file-based routing)
- **UI & Runtime:** React 19.3, React Native 0.88, `@expo/vector-icons`, `expo-linear-gradient`, `@expo-google-fonts/poppins`
- **State Management:** [Zustand](https://github.com/pmndrs/zustand)
- **Maps & Storage:** `react-native-maps`, `@react-native-async-storage/async-storage`
- **Language:** TypeScript (strict mode)

---

## Project Structure

```text
EventHubApp/
├── app/                      # Expo Router screens & layouts
│   ├── (onboarding)/         # 3-slide onboarding carousel
│   ├── (auth)/               # Sign in, sign up, verification, reset password
│   ├── (main)/               # Bottom tabs: (home), events, map, profile
│   ├── event/[id].tsx        # Event details screen
│   ├── organizer/[id].tsx    # Organizer profile (About / Event / Reviews)
│   ├── filter.tsx            # Filter modal
│   ├── invite.tsx            # Invite friends screen
│   ├── notifications.tsx     # Notifications & empty state
│   ├── bookmarks.tsx         # Saved bookmarked events
│   ├── create.tsx            # Create new event screen
│   ├── messages.tsx          # Conversations screen
│   ├── settings.tsx          # App settings
│   ├── contact.tsx           # Contact support
│   └── help.tsx              # Help & FAQs
├── components/               # Reusable UI components & modals
│   ├── cards/                # EventListItem, skeletons
│   ├── common/               # AppButton, DrawerMenu, EventHubLogo, Skeleton
│   └── modals/               # TicketBookingModal, ShareModal
├── constants/                # Colors, Typography, Spacing, MockData, eventStore
├── assets/images/            # App icons, splash, onboarding artwork
├── app.json                  # Expo configuration
├── LICENSE                   # MIT License
└── package.json
```

---

## Getting Started

### Prerequisites

- Node.js 20+
- npm 10+
- Expo Go app (iOS / Android) or Android/iOS emulator

### Installation

```bash
git clone https://github.com/truonga-dev/EventHub_app.git
cd EventHub_app
npm install
```

### Running the App

```bash
# Start Expo development server (clear Metro cache)
npx expo start -c

# Run on Android / iOS / Web
npm run android
npm run ios
npm run web
```

### Verification

```bash
# TypeScript check
npx tsc --noEmit

# Expo project health check
npx expo-doctor
```

---

## License

This project is licensed under the **MIT License** — see the [LICENSE](./LICENSE) file for details.
