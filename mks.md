

// cost ---> total shirt ke banane me jo cost laga
// price --> jo shirt ka price h
// rate ---> milk 60 rupeye h per liter

## ClI Project Open

/// npx @react-native-communtiy/cli@latest init firstApp(appname written)


## File and folder understand

1. App.tsx ---> Entry point h
2. index.js ---> Root Point h
3. app.json ---> Project configuration h (project name change etc)
4. tsconfig.json ---> Deployement time change code here file
5.

## Run and debug for

1. npx react-native start ----> run karne pe mujhe localhost url se web etc check kar sakte h

2. npx react-native run-android -----> only android pe run hota h o v emulater ke sath

3. npm run android




====================================================


##  Types of Navigation in React native
1. Stack Navigation
2. Tab Navigation
3. Drawer Navigation


======================================

## Build Make In React Native

# ⭐ Debug Build (Install on phone/emulator)
1. npx react-native run-android

# ⭐ Clean Build
1. cd android
2. gradlew clean

# ⭐ Release APK Build (Production)
1. cd android
2. gradlew assembleRelease

# APK Output: android/app/build/outputs/apk/release/app-release.apk

# ⭐ AAB Build for Play Store (Recommended)
1. cd android
2. gradlew bundleRelease

# AAB Output: android/app/build/outputs/bundle/release/app-release.aab

===============================================

# 🚀 CMD: iOS Build Commands (Only macOS)

# ⭐ Install Pods
1. cd ios
2. pod install
3. cd ..

# ⭐ Clean iOS Build
1. cd ios
2. xcodebuild clean
3. cd ..

# ⭐ Archive Build for IPA
1. cd ios
2. xcodebuild -workspace YourApp.xcworkspace -scheme YourApp -configuration Release -archivePath ./build/YourApp.xcarchive archive


# ⭐ Export IPA
1. xcodebuild -exportArchive -archivePath ./build/YourApp.xcarchive -exportOptionsPlist ./exportOptions.plist -exportPath ./build


# 🛠 Want Fully Automated Build Script?

# I can generate a single CMD script:

# build-android.bat
# build-ios.sh