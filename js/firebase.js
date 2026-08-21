/* =====================================================
   進化 CREW
   FIREBASE CONNECTION SYSTEM
===================================================== */


(() => {


"use strict";



// CONFIGURACIÓN FIREBASE EXISTENTE

const firebaseConfig = {

    apiKey: "AIzaSyALQ9Q0cirNIaN_0F7AJ237aFo3bBRQl2Ym0",

    authDomain: "shinka-crew.firebaseapp.com",

    projectId: "shinka-crew",

    storageBucket: "shinka-crew.firebasestorage.app",

    messagingSenderId: "628481987398",

    appId: "1:628481987398:web:6c0a842fd90dd8cb660b47",

    measurementId: "G-94RJQ9WBTD"

};





// INICIAR FIREBASE

firebase.initializeApp(firebaseConfig);





// REFERENCIA FIRESTORE

const db = firebase.firestore();





// EXPONER GLOBALMENTE

window.FIREBASE = {

    db

};





console.log(
"🔥 FIREBASE ONLINE"
);



})();