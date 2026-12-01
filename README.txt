PRAYAGRAJ BATTLE — ANDROID + ONLINE SERVER
===============================================

This package contains:
1) Android Studio project under /android
2) Node.js Socket.IO server under /server

ANDROID
-------
Open the project root in Android Studio, wait for Gradle sync, then Build > Build APK(s).
The Android app loads app/src/main/assets/index.html.

IMPORTANT:
Edit SERVER_URL inside index.html before building the APK:
const SERVER_URL = "https://YOUR_PUBLIC_SERVER";

For local testing on the same Wi-Fi, use your computer's LAN IP:
http://192.168.x.x:3000
(Phone and computer must be on the same Wi-Fi.)

SERVER
------
cd server
npm install
npm start

Then deploy the server to any Node.js-compatible host. Use HTTPS/WSS for production.

GAME
----
Original Prayagraj-inspired map. No PUBG assets, logos, characters or sounds are included.
Mobile controls: joystick, FIRE, RELOAD, RUN.
Hindi intro uses Android/browser speech synthesis.
