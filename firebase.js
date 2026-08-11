/* =========================================
   🔥 FIREBASE - ECOPUNTOS
========================================= */


/* FIREBASE APP */

import {
    initializeApp
} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-app.js";


/* AUTHENTICATION */

import {
    getAuth
} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-auth.js";


/* FIRESTORE */

import {
    getFirestore
} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js";



/* =========================================
   CONFIGURACIÓN DE FIREBASE
========================================= */

const firebaseConfig = {

    apiKey:
        "AIzaSyB33gXS5pOfBfjnLpQRufZkcTyWWDQH7fw",

    authDomain:
        "eco-puntos-27268.firebaseapp.com",

    projectId:
        "eco-puntos-27268",

    storageBucket:
        "eco-puntos-27268.firebasestorage.app",

    messagingSenderId:
        "1044885565870",

    appId:
        "1:1044885565870:web:7548c0bf6edb94d537d83f"

};



/* =========================================
   INICIALIZAR FIREBASE
========================================= */

const app =
    initializeApp(
        firebaseConfig
    );



/* =========================================
   AUTENTICACIÓN
========================================= */

const auth =
    getAuth(
        app
    );



/* =========================================
   FIRESTORE
========================================= */

const db =
    getFirestore(
        app
    );



/* =========================================
   EXPORTAR
========================================= */

export {
    app,
    auth,
    db
};



console.log(
    "🔥 Firebase EcoPuntos conectado correctamente"
);