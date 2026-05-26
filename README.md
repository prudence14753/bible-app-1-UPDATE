# Global Bible App

A React Native Bible app structured for Windows, iOS, and Android.

## Included features

- Multi-platform React Native app shell
- Bible reader with all 66 books and chapter navigation
- Large translation catalog via the AO Lab Bible JSON API
- Text-to-speech controls for chapter and verse playback
- Bookmarks, highlights, notes, and recent history
- Reading settings for font scale, autoplay, TTS rate, TTS pitch, and UI language
- World language picker data for a global UX foundation
- Local state persistence through AsyncStorage

## Project layout

- `App.tsx`: app entrypoint
- `src/RootScreen.tsx`: main UI shell and screens
- `src/state/AppProvider.tsx`: shared state, persistence, chapter loading
- `src/services/bibleApi.ts`: translation, books, and chapter API access
- `src/services/tts.ts`: text-to-speech adapter
- `src/services/storage.ts`: persisted app state
- `src/data/books.ts`: canonical Bible book metadata
- `src/data/worldLanguages.ts`: language list used in settings

## Notes about Bible content

This build uses the AO Lab Bible API at `https://bible.helloao.org/api`, which exposes a very large catalog of Bible translations and languages in JSON form.

The PDFs you provided are still useful as reference material, but this app currently does not parse them directly into an offline Bible bundle. The code is set up so an offline importer can be added later.

## Install and run

Once `node`, `npm`, and the React Native platform toolchains are available on the machine:

```powershell
npm install
npm run start
npm run android
npm run ios
npm run windows
```

## Native platform setup

You will still need the usual platform prerequisites:

- Android Studio and Android SDK for Android
- Xcode for iOS
- React Native Windows prerequisites for Windows

If you want, the next pass can generate or wire up the native project directories after the local Node toolchain is working cleanly.
