import React, { createContext, useContext, useEffect, useState } from 'react';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, sendEmailVerification, sendPasswordResetEmail, updateProfile, onAuthStateChanged, signOut, GoogleAuthProvider, signInWithPopup, RecaptchaVerifier, signInWithPhoneNumber, ConfirmationResult, User as FUser } from 'firebase/auth';
import { auth, hasFirebaseConfig } from '../backend/firebase';
import '../data/firebaseSetup';
import { switchUserData } from '../utils/userData';

interface User { id: string; name: string; email: string; gender: 'male'|'female'|'other'; isGuest?: boolean }
type Result = { success: boolean; error?: string; message?: string };
interface Ctx { user: User|null; isLoading: boolean; login(e: string, p: string): Promise<Result>; signup(n: string, e: string, p: string): Promise<Result>; google(): Promise<Result>; resetPassword(e: string): Promise<Result>; logout(): Promise<void>; sendOtp(phone: string): Promise<Result>; verifyOtp(code: string): Promise<Result> }
const AuthContext = createContext<Ctx|undefined>(undefined);
export const useAuth = () => { const c = useContext(AuthContext); if (!c) throw new Error('AuthProvider missing'); return c; };

const errors: Record<string,string> = { 'auth/invalid-credential': 'Wrong email or password.', 'auth/email-already-in-use': 'An account with this email already exists.', 'auth/weak-password': 'Choose a stronger password.', 'auth/too-many-requests': 'Too many attempts. Try again later.', 'auth/invalid-verification-code': 'Wrong OTP.', 'auth/code-expired': 'OTP expired. Request a new one.', 'auth/popup-closed-by-user': 'Sign-in was cancelled.' };
const run = async (f: () => Promise<Result>): Promise<Result> => {
  if (!hasFirebaseConfig) return { success: false, error: 'Sign-in is not configured. Add the Firebase keys.' };
  try { return await f(); } catch (e) { return { success: false, error: errors[(e as { code?: string }).code ?? ''] ?? 'Something went wrong. Please try again.' }; }
};
const map = (u: FUser): User => ({ id: u.uid, name: u.displayName || u.email?.split('@')[0] || u.phoneNumber || 'User', email: u.email || '', gender: 'other' });

let pending: ConfirmationResult | null = null;
let captcha: RecaptchaVerifier | null = null;

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User|null>(null);
  const [isLoading, setLoading] = useState(hasFirebaseConfig);
  useEffect(() => {
    if (!hasFirebaseConfig) return;
    return onAuthStateChanged(auth, u => {
      const ok = u && (u.emailVerified || u.phoneNumber) ? u : null;
      if (ok) switchUserData(ok.uid);
      setUser(ok ? map(ok) : null); setLoading(false);
    });
  }, []);
  const value: Ctx = {
    user, isLoading,
    login: (e, p) => run(async () => {
      const { user: u } = await signInWithEmailAndPassword(auth, e, p);
      if (!u.emailVerified) { await sendEmailVerification(u).catch(() => {}); await signOut(auth); return { success: false, error: 'Verify your email first. Check your inbox and spam folder.' }; }
      return { success: true };
    }),
    signup: (n, e, p) => run(async () => {
      const { user: u } = await createUserWithEmailAndPassword(auth, e, p);
      await updateProfile(u, { displayName: n }); await sendEmailVerification(u); await signOut(auth);
      return { success: true, message: 'Account created. Open the verification link in your email, then sign in.' };
    }),
    google: () => run(async () => { await signInWithPopup(auth, new GoogleAuthProvider()); return { success: true }; }),
    resetPassword: e => run(async () => { await sendPasswordResetEmail(auth, e); return { success: true, message: 'If an account exists, a reset link has been sent.' }; }),
    sendOtp: phone => run(async () => {
      if (!/^\+[1-9]\d{7,14}$/.test(phone)) return { success: false, error: 'Use the country code, for example +919876543210.' };
      captcha?.clear(); captcha = new RecaptchaVerifier(auth, 'recaptcha', { size: 'invisible' });
      pending = await signInWithPhoneNumber(auth, phone, captcha);
      return { success: true, message: 'OTP sent.' };
    }),
    verifyOtp: code => run(async () => {
      if (!pending) return { success: false, error: 'Request an OTP first.' };
      await pending.confirm(code); return { success: true };
    }),
    logout: async () => { switchUserData(null); if (hasFirebaseConfig) await signOut(auth); window.location.assign('/'); },
  };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
