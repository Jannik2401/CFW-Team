require('dotenv').config();
const mongoose = require('mongoose');

console.log("Starte Verbindungsversuch...");

mongoose.connect(process.env.MONGO_URI, {
    serverSelectionTimeoutMS: 5000 // Zeitlimit für die Verbindung
})
.then(() => {
    console.log("✅ Erfolgreich mit MongoDB verbunden!");
})
.catch((err) => {
    console.error("❌ VERBINDUNGSFEHLER:");
    console.error("Fehlernachricht:", err.message);
    console.error("Prüfe deine .env Datei und deine Netzwerk-Einstellungen.");
});