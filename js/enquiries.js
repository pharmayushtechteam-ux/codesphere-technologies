// Saves a website enquiry to Firestore (collection: enquiries).
import { db } from "./firebase.js";
import { collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const clip = (v, n) => String(v ?? "").trim().slice(0, n);

export async function saveEnquiry(d) {
  const ref = await addDoc(collection(db, "enquiries"), {
    name: clip(d.name, 100),
    email: clip(d.email, 254),
    company: clip(d.company, 120),
    service: clip(d.service, 60),
    details: clip(d.details, 5000),
    status: "new",
    createdAt: serverTimestamp()
  });
  return ref.id;
}
