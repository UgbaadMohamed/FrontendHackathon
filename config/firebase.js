// Firebase imports
import { initializeApp } from 'firebase/app';
import { getStorage, ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

// Firebase configuration and initialization
const firebaseConfig = {
  apiKey: "AIzaSyBg32ox0LthCya-T8xcVMBZjbd_HetiXZg",
  authDomain: "vrfs-fbf6d.firebaseapp.com",
  projectId: "vrfs-fbf6d",
  storageBucket: "vrfs-fbf6d.appspot.com",
  messagingSenderId: "507031425504",
  appId: "1:507031425504:ios:b033f9c75a25d691dadb85",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const storage = getStorage(app);
const auth = getAuth(app);
export { app, db, auth, storage };//synlig i andre filer
 