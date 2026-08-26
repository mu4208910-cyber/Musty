# Musty Mobile (Expo)

This is an Expo managed React Native app that connects to the Musty backend.

Quickstart

1. Install Expo CLI (optional but recommended):

   npm install -g expo-cli

2. From the mobile directory:

   cd mobile
   npm install
   npm start

3. Run in an emulator or on your device using the Expo Go app.

Notes on backend URL
- By default the app tries http://10.0.2.2:3000 which maps to localhost when running Android emulator.
- You can configure BACKEND_URL using Expo config plugin (app.json extra) or by modifying App.js.

Building for Play Store
- To build an AAB for Play Store you can use Expo Application Services (EAS) or eject and use Gradle.
- EAS build requires an Expo account and configuration; see https://docs.expo.dev/eas/
