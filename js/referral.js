/* =====================================================
   進化 CREW
   SISTEMA DE REFERIDOS FIREBASE
===================================================== */


(() => {


"use strict";


let inviter = null;





/* =====================================================
   OBTENER INVITADOR
===================================================== */


function getInviterID(){


    const params =

    new URLSearchParams(

        window.location.search

    );


    return params.get("user");


}









/* =====================================================
   CARGAR INVITADOR
===================================================== */


function loadInviter(){


    const id = getInviterID();



    if(!id){

        window.location.href="index.html";

        return;

    }







    inviter = getUser(id);





    if(!inviter){


        window.location.href="index.html";


        return;


    }






    renderTokens();



}









/* =====================================================
   TOKENS DISPONIBLES
===================================================== */


function getAvailableTokens(){



    return (

        inviter.tokens -

        inviter.tokensUsed

    );



}









/* =====================================================
   MOSTRAR TOKENS
===================================================== */


function renderTokens(){



const container =

document.getElementById(

"tokenStatus"

);





if(!container){

    return;

}





container.innerHTML="";







const available =

getAvailableTokens();








for(let i=1;i<=5;i++){



    const token =

    document.createElement(

        "div"

    );





    token.className="token";






    if(i > available){


        token.classList.add(

            "used"

        );


    }






    token.textContent=i;



    container.appendChild(token);



}



}









/* =====================================================
   OBTENER SOLICITUDES FIREBASE
===================================================== */


async function getRequests(){



const snapshot =

await FIREBASE.db

.collection("requests")

.get();





return snapshot.docs.map(

doc => doc.data()

);



}









/* =====================================================
   GUARDAR SOLICITUD FIREBASE
===================================================== */


async function saveRequest(data){



await FIREBASE.db

.collection("requests")

.doc(data.id)

.set(data);



}









/* =====================================================
   ENVIAR REFERIDO
===================================================== */


async function sendReferral(event){



event.preventDefault();







const available =

getAvailableTokens();







if(available <= 0){



showMessage(

"NO TIENES INVITACIONES DISPONIBLES",

false

);



return;



}








const gender =

document.querySelector(

'input[name="gender"]:checked'

);







if(!gender){



showMessage(

"SELECCIONA EL GÉNERO",

false

);



return;


}









const name =

document.getElementById(

"refName"

).value.trim();







const lastname =

document.getElementById(

"refLastname"

).value.trim();








const requests =

await getRequests();









const duplicate =

requests.some(

request =>



request.name.toUpperCase()

===

name.toUpperCase()



&&



request.lastname.toUpperCase()

===

lastname.toUpperCase()



);








if(duplicate){



showMessage(

"ESTA PERSONA YA FUE REFERIDA",

false

);



return;



}









const request = {



id:

"REF-"

+

Date.now(),






name:name,





lastname:lastname,





gender:gender.value,





phone:

document.getElementById(

"refPhone"

).value,







instagram:

document.getElementById(

"refInstagram"

).value,







relationship:

document.getElementById(

"refRelation"

).value,







reason:

document.getElementById(

"refReason"

).value,







invitedBy:

inviter.id,







tokenUsed:

inviter.tokensUsed + 1,







status:

"PENDING",







date:

new Date().toISOString()



};











// GUARDAR SOLICITUD


await saveRequest(request);









// DESCONTAR TOKEN EN FIREBASE


await FIREBASE.db

.collection("users")

.doc(inviter.id)

.update({


tokensUsed:

firebase.firestore.FieldValue.increment(1)



});









// Actualizar memoria local


inviter.tokensUsed++;







renderTokens();








showMessage(

"SOLICITUD ENVIADA CORRECTAMENTE",

true

);








document

.getElementById(

"referralForm"

)

.reset();






}









/* =====================================================
   MENSAJES
===================================================== */


function showMessage(

text,

success

){



const box =

document.getElementById(

"refMessage"

);






box.textContent=text;





box.className =

success

?

"login-message message-success"

:

"login-message message-error";



}









/* =====================================================
   INICIO
===================================================== */


window.addEventListener(

"databaseReady",

()=>{





loadInviter();






document

.getElementById(

"referralForm"

)

.addEventListener(

"submit",

sendReferral

);





});







})();