        // 1. Configura tus credenciales de Firebase
const firebaseConfig = {
    apiKey: "AIzaSyARhmLNobM-h6WcU01b8cuDV2M3E8nlDb4",
    authDomain: "pacientes-b0f93.firebaseapp.com",
    projectId: "pacientes-b0f93",
    storageBucket: "pacientes-b0f93.firebasestorage.app",
    messagingSenderId: "578981073344",
    appId: "1:578981073344:web:f36827b73367d163ab7825",
    measurementId: "G-BFVLJJ13JE"
};

const app = firebase.initializeApp(firebaseConfig);
const db = app.firestore();
const usuariosLista = db.collection('pacientes')
const admiData = db.collection('admi');
const admiCita = db.collection('administracionCitas')
const admin = db.collection('datosAdmi')