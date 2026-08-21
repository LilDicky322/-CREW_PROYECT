/* =====================================================
   進化 CREW
   SISTEMA DE AUTENTICACIÓN
===================================================== */

(() => {

"use strict";


/* =====================================================
   LOGIN
===================================================== */

window.loginUser = async function(id, password){

    try {

        /*
           Firebase/database.js debe estar cargado
           antes de auth.js.
        */

        if (!window.DATABASE) {

            return {
                success: false,
                message: "BASE DE DATOS NO DISPONIBLE"
            };

        }


        if (!DATABASE.loaded) {

            return {
                success: false,
                message: "BASE DE DATOS AÚN NO ESTÁ LISTA"
            };

        }


        const user = validateUser(

            id.trim().toUpperCase(),

            password.trim()

        );


        if (!user) {

            return {
                success: false,
                message: "CREDENCIALES INCORRECTAS"
            };

        }


        if (user.status !== "ACTIVE") {

            return {
                success: false,
                message: "USUARIO BLOQUEADO"
            };

        }


        sessionStorage.setItem(

            "currentUser",

            JSON.stringify(user)

        );


        let redirect =

            "invitation.html?user=" +

            user.id;


        if (user.role === "ADMIN") {

            redirect = "admin.html";

        }


        return {

            success: true,

            user: user,

            redirect: redirect

        };


    } catch (error) {

        console.error(

            "ERROR EN LOGIN:",

            error

        );


        return {

            success: false,

            message: "ERROR DE CONEXIÓN CON LA BASE DE DATOS"

        };

    }

};


/* =====================================================
   USUARIO ACTUAL
===================================================== */

window.getCurrentUser = function(){

    const data = sessionStorage.getItem(
        "currentUser"
    );

    if (!data) {
        return null;
    }

    try {

        return JSON.parse(data);

    } catch (error) {

        console.error(
            "ERROR LEYENDO SESIÓN",
            error
        );

        return null;

    }

};


/* =====================================================
   VALIDAR ADMIN
===================================================== */

window.requireAdmin = function(){

    const user = getCurrentUser();


    if (
        !user ||
        user.role !== "ADMIN"
    ) {

        window.location.href = "index.html";

        return false;

    }


    return true;

};


/* =====================================================
   CERRAR SESIÓN
===================================================== */

window.logoutUser = function(){

    sessionStorage.removeItem(
        "currentUser"
    );

    window.location.href = "index.html";

};


/* =====================================================
   PROTEGER INVITACIÓN
===================================================== */

window.requireGuest = function(){

    const user = getCurrentUser();


    if (!user) {

        window.location.href = "index.html";

        return false;

    }


    return true;

};


})();