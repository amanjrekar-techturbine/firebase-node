import express from "express";
import admin from "firebase-admin";
import "dotenv/config";
import serviceAccount from "../firebaseAdminConfig.json"

let app = express();

app.use(express.json());

// Initialize Firebase Admin
admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
})

app.get("/api/auth/google", async (req, res) => {
    let db = admin.firestore();

    try {

        const handleGoogleLogin = async () => {
            try {
                const result = await signInWithPopup(auth, provider);
                const user = result.user;
                const token = await user.getIdToken();
                console.log("✅ Google User:", user);
                console.log("🪪 Firebase JWT:", token);
            } catch (error) {
                console.error("❌ Google Login Failed:", error);
            }
        };

    } catch (error) {
        res.status()
    }
})



app.listen(process.env.PORT, () => {
    console.log(`Server started at port ${process.env.PORT}`)
})

