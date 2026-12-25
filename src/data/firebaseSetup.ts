// Runs once, before any sign-in or database call: local emulators (tests only) and App Check.
import { connectAuthEmulator } from 'firebase/auth';
import { connectFirestoreEmulator } from 'firebase/firestore';
import { initializeAppCheck, ReCaptchaEnterpriseProvider } from 'firebase/app-check';
import { auth, db, hasFirebaseConfig } from '../backend/firebase';

const env = import.meta.env;

if (hasFirebaseConfig) {
  if (env.DEV && env.VITE_USE_EMULATORS === 'true') {
    connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true });
    connectFirestoreEmulator(db, '127.0.0.1', 8080);
  } else if (env.VITE_RECAPTCHA_ENTERPRISE_SITE_KEY) {
    // The site key is public by design. On localhost, register the debug token printed in the console.
    if (env.DEV) (self as unknown as { FIREBASE_APPCHECK_DEBUG_TOKEN: boolean }).FIREBASE_APPCHECK_DEBUG_TOKEN = true;
    initializeAppCheck(auth.app, {
      provider: new ReCaptchaEnterpriseProvider(env.VITE_RECAPTCHA_ENTERPRISE_SITE_KEY),
      isTokenAutoRefreshEnabled: true,
    });
  }
}
