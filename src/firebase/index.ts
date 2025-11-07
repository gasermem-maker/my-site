'use client';

import { firebaseConfig } from '@/firebase/config';
import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// ⚠️ Теперь можно безопасно билдить и деплоить на Netlify
export function initializeFirebase() {
  // Если выполняется на сервере (например, при билде Netlify),
  // пропускаем инициализацию Firebase
  if (typeof window === 'undefined') {
    console.warn('Firebase initialization skipped on server.');
    return {
      firebaseApp: null,
      auth: null,
      firestore: null
    };
  }

  if (!getApps().length) {
    let firebaseApp;
    try {
      // 🔹 Используем firebaseConfig всегда
      firebaseApp = initializeApp(firebaseConfig);
    } catch (e) {
      console.error('Firebase initialization failed:', e);
      throw e;
    }

    return getSdks(firebaseApp);
  }

  return getSdks(getApp());
}

export function getSdks(firebaseApp: FirebaseApp | null) {
  if (!firebaseApp) {
    return { firebaseApp: null, auth: null, firestore: null };
  }

  return {
    firebaseApp,
    auth: getAuth(firebaseApp),
    firestore: getFirestore(firebaseApp)
  };
}

export * from './provider';
export * from './client-provider';
export * from './firestore/use-collection';
export * from './firestore/use-doc';
export * from './errors';
export * from './error-emitter';
