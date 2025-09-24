import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { addDoc, collection, getFirestore } from "firebase/firestore";
import { toast } from "react-toastify";

const firebaseConfig = {
  apiKey: "AIzaSyAbC8AP6jmRpzRAkMfliKKIOkMA1M6i2ZI",
  authDomain: "neflixclone-37c3b.firebaseapp.com",
  projectId: "neflixclone-37c3b",
  storageBucket: "neflixclone-37c3b.firebasestorage.app",
  messagingSenderId: "185040268062",
  appId: "1:185040268062:web:f7997eb5a8ed53324d370f",
  measurementId: "G-S2JV1HGHNM"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const db = getFirestore(app);

const signup = async (name, email, password)=>{
    try {
        const res = await createUserWithEmailAndPassword(auth, email, password);
        const user = res.user;
        await addDoc(collection(db, "user"), {
            uid: user.uid,
            name,
            authProvider: "local",
            email,
        });
    } catch (error) {
        console.log(error);
        toast.error(error.code.split('/')[1].split('-').join(' '));
    }
}

const login = async (email, password) =>{
    try {
        await signInWithEmailAndPassword(auth, email, password);
    } catch (error) {
        console.log(error);
        toast.error(error.code.split('/')[1].split('-').join(' '));
    }
}

const logout = () =>{
    signOut(auth)
}

export { auth, db, signup, login, logout };