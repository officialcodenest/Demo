import { initializeApp, getApps } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, updateProfile, sendPasswordResetEmail, signOut, GoogleAuthProvider, signInWithPopup } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';
import { getFirestore, collection, doc, getDoc, getDocs, setDoc, addDoc, updateDoc, deleteDoc, query, where, orderBy, limit, serverTimestamp } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';

const cfg=window.CODENEST_CONFIG||{};
export const firebaseConfigured=Boolean(cfg.apiKey&&cfg.authDomain&&cfg.projectId&&cfg.appId);
let app=null;
if(firebaseConfigured) app=getApps().length?getApps()[0]:initializeApp(cfg);
export const auth=app?getAuth(app):null;
export const db=app?getFirestore(app):null;
export const firebase={collection,doc,getDoc,getDocs,setDoc,addDoc,updateDoc,deleteDoc,query,where,orderBy,limit,serverTimestamp};
export { onAuthStateChanged,signInWithEmailAndPassword,createUserWithEmailAndPassword,updateProfile,sendPasswordResetEmail,signOut,GoogleAuthProvider,signInWithPopup };
export function listenAuth(callback){return auth?onAuthStateChanged(auth,callback):callback(null);}
export function tokenIsAdmin(user){return user?.getIdTokenResult?user.getIdTokenResult().then(r=>r.claims?.admin===true):Promise.resolve(false);}
