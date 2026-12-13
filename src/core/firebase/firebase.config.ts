import { getApp, getApps, initializeApp } from "firebase/app";

export const firebaseConfig = {
  apiKey: "AIzaSyD3UGpKNlheHyl6VcaQ0-kOniVsL1B4dIw",
  authDomain: "myway---jornada-de-pacientes.firebaseapp.com",
  projectId: "myway---jornada-de-pacientes",
  storageBucket: "myway---jornada-de-pacientes.firebasestorage.app",
  messagingSenderId: "1000473653809",
  appId: "1:1000473653809:web:048e1db2dec361a7e95b10",
};

export const firebaseApp = getApps().length
  ? getApp()
  : initializeApp(firebaseConfig);

export const API_BASE_URL =
  "https://us-central1-myway---jornada-de-pacientes.cloudfunctions.net/api";
