import { initializeApp } from "firebase/app";
import { getStorage } from "firebase/storage";
import { getFirestore } from "firebase/firestore"; // Add this import

const firebaseConfig = {
    apiKey: "AIzaSyBlQjZGEu1wHA5HdQaSeZ98QB7G_4ps4Mc",
    authDomain: "app-one-da1ad.firebaseapp.com",
    projectId: "app-one-da1ad",
    storageBucket: "app-one-da1ad.appspot.com",
    messagingSenderId: "172679399436",
    appId: "1:172679399436:web:44b92efe18a413da0b8629",
    measurementId: "G-F8HS9S31TJ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const db = getFirestore(app); // Now getFirestore is defined
export const storage = getStorage(app);
