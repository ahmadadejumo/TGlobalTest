# 📱 TGLOBAL Patients App — React Native (Expo + TypeScript)

This project is an implementation of the TGLOBAL assignment design using **React Native**, **Expo**, **TypeScript**, **twrnc (Tailwind RN)**, **React Navigation**, **Zustand**, and **Gorhom Bottom Sheet**.

The UI closely follows the provided **Figma design**, featuring:

- Responsive patient listing screen
- Animated top tab navigation
- Bottom tab navigation
- Expandable patient cards
- Working bottom sheet modal for consultation notes
- Clean, scalable folder structure
- Reusable components
- High-fidelity styling matching the Figma

---

## 🚀 Features

### **✓ Pixel-perfect UI**

Accurate implementation of the Figma design using Tailwind-style classes with `twrnc`.

### **✓ Top Tab Navigation**

Custom animated tabs using `Animated.Value`, not a library — matches Figma precisely.

### **✓ Bottom Tab Navigation**

Built using **React Navigation Bottom Tabs** with custom icons.

### **✓ Expandable Patient Cards**

Smooth expand/collapse animation using `LayoutAnimation`.

### **✓ Gorhom BottomSheetModal**

Slide-up modal for viewing consultation notes, fully interactive.

### **✓ Zustand Store**

Global patient state, expanded card state, and patient notes.

### **✓ Dummy Data**

Realistic patient profiles with:

- Phone number
- Email
- Appointment dates
- Avatar URLs
- Notes array

---

## ▶️ How to Run the Project

Follow these steps to run the TGLOBAL Patients app locally.

---

### **1. Clone the repository**

````bash
git clone <your-repo-url>
cd tglobal-patients

## Prerequisites

1. Node.js (v16 or newer recommended) and npm or yarn installed.
2. Expo CLI (optional but recommended):
   ```bash
   npm install -g expo-cli
   # or
   yarn global add expo-cli
````

3. A physical device or emulator/simulator (Android Studio emulator or iOS Simulator).

---

## 1) Clone the repository

If you have a GitHub repo created, clone it. If not, copy the project files into a local folder.

```bash
git clone <your-repo-url>
cd tglobal-patients
```

---

## 2) Install dependencies

Run the package manager of your choice.

```bash
# npm
npm install

# or yarn
yarn
```

## 3) Start the Metro bundler (clear cache recommended)

Run the dev server. It is strongly recommended to clear Metro cache after installing native-plugin changes (Reanimated, gorhom).

```bash
# recommended
expo start -c

# or
npm start -- --reset-cache
```

## 4) Useful commands

```bash
# start dev server
expo start

# start and clear cache
expo start -c

# run on android emulator
expo run:android

# run on ios simulator
expo run:ios

```
