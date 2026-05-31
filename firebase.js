import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js';
import { getFirestore } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js';
import { getStorage } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-storage.js';
const firebaseConfig={apiKey:'REPLACE',authDomain:'REPLACE',projectId:'REPLACE',storageBucket:'REPLACE'};
const app=initializeApp(firebaseConfig);
export const db=getFirestore(app);
export const storage=getStorage(app);