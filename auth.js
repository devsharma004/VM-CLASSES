// js/auth.js
import { auth, db } from "./firebase.js";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

import {
  doc, setDoc
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const $ = (q)=>document.querySelector(q);

// Signup
$("#signupBtn")?.addEventListener("click", async ()=>{
  const email = $("#email").value;
  const pass = $("#password").value;
  const phone = $("#phone").value;

  const res = await createUserWithEmailAndPassword(auth, email, pass);
  await setDoc(doc(db, "users", res.user.uid), {
    email, phone, role:"student", createdAt: Date.now()
  });
  location.href = "dashboard.html";
});

// Login
$("#loginBtn")?.addEventListener("click", async ()=>{
  const email = $("#email").value;
  const pass = $("#password").value;

  await signInWithEmailAndPassword(auth, email, pass);
  location.href = "dashboard.html";
});

// Protect dashboard
export function guard(){
  onAuthStateChanged(auth, (user)=>{
    if(!user) location.href="index.html";
  });
}

// Logout
$("#logoutBtn")?.addEventListener("click", async ()=>{
  await signOut(auth);
  location.href = "index.html";
});