# Campus Navigator (React Native Expo)

Jada Rodgers · CSCI 4221 · Group 1 · Project 5

A phone app (iPhone and Android) made with Expo. It was generated with `npx create-expo-app`, then the screens were built with AI help from the prototype in [../ai-prompt.md](../ai-prompt.md). It covers Billy C. Black Building (BCB), Floor 1 at Albany State University.

## Run it

You need Node.js LTS. In the VS Code terminal:

```sh
cd Project-5/campus-navigator-app
npm install
npx expo start
```

Scan the QR code with the Expo Go app (phone and computer on the same Wi-Fi), or press `w` to open it in a browser.

## Screens and clicks

| Screen | File | How you get there |
| ------ | ---- | ----------------- |
| Home (search) | `src/app/index.tsx` | Opens first |
| Building details | `src/app/building.tsx` | Tap **Find a Building** |
| Floor 1 list | `src/app/floor/[id].tsx` | Tap **Floor 1** |
| Room and map | `src/app/room/[id].tsx` | Tap a room, or search **BCB 119** on Home |
| Saved | `src/app/saved.tsx` | **Saved** tab |
| Settings | `src/app/settings.tsx` | **Settings** tab (dark appearance works) |

Search works offline: the BCB Floor 1 room list and the floor plan are bundled in `src/data/`.
