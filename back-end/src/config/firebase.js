import admin from "firebase-admin";
import { env } from "./env.js";

if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert(env.firebaseServiceAccount),
  });
}

const db = admin.firestore();

export { admin, db };
