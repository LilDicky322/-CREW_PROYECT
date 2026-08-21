/* =====================================================
   進化 CREW
   SISTEMA DE INVITACIÓN
===================================================== */


(() => {


"use strict";


let currentUser = null;



/* =====================================================
   OBTENER USUARIO URL
===================================================== */


function getUserFromURL(){


    const params =

    new URLSearchParams(

        window.location.search

    );


    return params.get("user");


}







/* =====================================================
   CARGAR INVITACIÓN
===================================================== */


function loadInvitation(){


    const id =

    getUserFromURL();



    if(!id){

        window.location.href="index.html";

        return;

    }





    currentUser =

    getUser(id);





    if(!currentUser){

        window.location.href="index.html";

        return;

    }



    renderUser();

    renderEvent();

    renderTokens();



}







/* =====================================================
   DATOS USUARIO
===================================================== */


function renderUser(){



document.getElementById(

"guestName"

).textContent =

currentUser.name;



document.getElementById(

"guestId"

).textContent =

currentUser.id;



document.getElementById(

"guestGender"

).textContent =

currentUser.gender;



document.getElementById(

"guestStatus"

).textContent =

currentUser.status;



document.getElementById(

"guestTokens"

).textContent =

(

currentUser.tokens -

currentUser.tokensUsed

)

+

" DISPONIBLES";



}








/* =====================================================
   EVENTO
===================================================== */


function renderEvent(){


const event =

getEventConfig()

.event;



document.getElementById(

"eventDate"

).textContent =

event.date;



document.getElementById(

"eventTime"

).textContent =

event.time;



document.getElementById(

"dressCode"

).textContent =

event.dressCode;



if(

document.getElementById(

"eventDescription"

)

){


document.getElementById(

"eventDescription"

).textContent =

event.description;



}



}







/* =====================================================
   TOKENS FIREBASE
===================================================== */


async function renderTokens(){


const box =

document.getElementById(

"tokensContainer"

);



if(!box){

return;

}



box.innerHTML="";




try{


const doc =

await FIREBASE.db

.collection("users")

.doc(currentUser.id)

.get();





if(!doc.exists){

console.error(

"USUARIO NO ENCONTRADO EN FIREBASE"

);

return;

}






const user = doc.data();





const tokensUsed =

user.tokensUsed || 0;





const totalTokens =

user.tokens || 5;









for(

let i=1;

i<=totalTokens;

i++

){



const token =

document.createElement(

"div"

);



token.className="token";





if(

i <= tokensUsed

){


token.classList.add(

"used"

);


}



token.textContent=i;



box.appendChild(token);



}





}

catch(error){



console.error(

"ERROR CARGANDO TOKENS",

error

);



}



}



/* =====================================================
   UBICACIÓN
===================================================== */

function setupLocation(){

    const button =
        document.getElementById(
            "locationButton"
        );

    const message =
        document.getElementById(
            "locationMessage"
        );


    if(!button){

        return;

    }


    button.onclick = () => {

        window.dispatchEvent(
            new Event(
                "scanLocation"
            )
        );


        message.textContent =
            "LOCALIZANDO PUNTO DE ACCESO...";


        message.className =
            "login-message";


        setTimeout(() => {


            const config =
                getEventConfig();


            const event =
                config?.event;


            const location =
                event?.location;


            if(!location){

                message.textContent =
                    "UBICACIÓN NO CONFIGURADA";

                message.className =
                    "login-message message-error";

                console.error(
                    "ERROR: CONFIGURACIÓN DE UBICACIÓN NO ENCONTRADA",
                    config
                );

                return;

            }


            if(!location.mapUrl){

                message.textContent =
                    "ENLACE DE UBICACIÓN NO CONFIGURADO";

                message.className =
                    "login-message message-error";

                console.error(
                    "ERROR: mapUrl NO EXISTE",
                    location
                );

                return;

            }


            message.innerHTML = `

                PUNTO ENCONTRADO

                <br><br>

                ESTADO:

                ${location.status || "ONLINE"}

            `;


            message.className =
                "login-message message-success";


            /*
               Abrir el mapa
            */

            window.open(
                location.mapUrl,
                "_blank"
            );


        }, 2000);


    };

}









/* =====================================================
   CONFIRMAR ASISTENCIA FIREBASE
===================================================== */


function setupConfirmation(){


const button =

document.getElementById(
"confirmButton"
);



const cancel =

document.getElementById(
"cancelAttendance"
);



const message =

document.getElementById(
"confirmMessage"
);



if(!button){

return;

}






const userRef =

FIREBASE.db

.collection("users")

.doc(currentUser.id);








async function updateButton(){



const doc =

await userRef.get();




if(!doc.exists){

return;

}



const user = doc.data();





if(user.attendance === "CONFIRMADO"){



button.disabled=true;



button.textContent=

"ASISTENCIA CONFIRMADA";



}

else{



button.disabled=false;



button.textContent=

"CONFIRMAR ASISTENCIA";



}



}









button.onclick = async ()=>{



try{



await userRef.update({


attendance:"CONFIRMADO",


attendanceDate:

new Date().toISOString()



});





document.getElementById(

"guestStatus"

).textContent =

"CONFIRMADO";





message.textContent =

"ASISTENCIA REGISTRADA";



message.className =

"login-message message-success";







window.dispatchEvent(

new Event(

"attendanceConfirmed"

)

);






updateButton();





}

catch(error){



console.error(

"ERROR CONFIRMANDO",

error

);



message.textContent =

"ERROR REGISTRANDO ASISTENCIA";



message.className =

"login-message message-error";



}



};









cancel.onclick = async ()=>{



try{



await userRef.update({


attendance:"CANCELADO"



});







document.getElementById(

"guestStatus"

).textContent =

"CANCELADO";







message.textContent =

"CONFIRMACIÓN CANCELADA";



message.className =

"login-message message-error";





updateButton();





}

catch(error){



console.error(

"ERROR CANCELANDO",

error

);



}



};







updateButton();





}








/* =====================================================
   REFERIDOS
===================================================== */


function setupReferral(){



const button =

document.getElementById(

"referralButton"

);



if(!button){

return;

}



button.onclick=()=>{


window.location.href=

"referral.html?user="

+

currentUser.id;



};



}








/* =====================================================
   INICIO
===================================================== */


window.addEventListener(

"databaseReady",

()=>{



loadInvitation();



setupLocation();



setupConfirmation();



setupReferral();



});



})();