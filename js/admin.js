/* =====================================================
   進化 CREW
   ADMIN COMMAND CENTER FIREBASE
===================================================== */


(() => {


"use strict";


let lastCredential = null;



/* =====================================================
   INICIO
===================================================== */


function initAdmin(){


if(!requireAdmin()){

return;

}


renderAll();

loadLastCredential();


}






/* =====================================================
   OBTENER USUARIOS FIREBASE
===================================================== */


async function getAllUsers(){


const snapshot =

await FIREBASE.db

.collection("users")

.get();




return snapshot.docs.map(

doc => doc.data()

);


}








/* =====================================================
   ESTADISTICAS
===================================================== */


async function renderStats(){


const users =

await getAllUsers();





document.getElementById(

"totalUsers"

).textContent =

users.length;







const requests =

await getRequests();





document.getElementById(

"pendingRequests"

).textContent =

requests.filter(

r=>r.status==="PENDING"

).length;







let tokens = 0;





users.forEach(

user=>{


if(user.role==="GUEST"){


tokens +=

(user.tokens || 0)

-

(user.tokensUsed || 0);


}


}

);







document.getElementById(

"totalTokens"

).textContent =

tokens;



}









/* =====================================================
   TABLA USUARIOS
===================================================== */


async function renderUsers(){



const table =

document.getElementById(

"usersTable"

);



table.innerHTML="";





const users =

await getAllUsers();







users.forEach(

user=>{



const row =

document.createElement(

"tr"

);





row.innerHTML = `


<td>${user.id}</td>

<td>${user.name || "-"}</td>

<td>${user.gender || "-"}</td>

<td>${user.tokens ?? "-"}</td>

<td>${user.status}</td>


`;





table.appendChild(row);



}

);



}










/* =====================================================
   SOLICITUDES FIREBASE
===================================================== */


async function getRequests(){



const snapshot =

await FIREBASE.db

.collection("requests")

.get();





return snapshot.docs.map(

doc => ({

firebaseId:doc.id,

...doc.data()

})

);



}








async function renderRequests(){



const container =

document.getElementById(

"requestsContainer"

);



container.innerHTML="";





const requests =

await getRequests();







requests

.filter(

r=>r.status==="PENDING"

)

.forEach(

request=>{



const card =

document.createElement(

"div"

);



card.className=

"request-card";





card.innerHTML = `


<div class="request-name">

${request.name}

${request.lastname}

</div>



<div class="request-info">


<div>

GÉNERO:

${request.gender}

</div>



<div>

INVITADO POR:

${request.invitedBy}

</div>



<div>

TELÉFONO:

${request.phone || "-"}

</div>



<div>

RELACIÓN:

${request.relationship}

</div>



</div>




<div class="admin-buttons">


<button

class="approve-button"

onclick="approveRequest('${request.firebaseId}')"

>

APROBAR

</button>



<button

class="reject-button"

onclick="rejectRequest('${request.firebaseId}')"

>

RECHAZAR

</button>



</div>


`;





container.appendChild(card);



}

);



}









/* =====================================================
   APROBAR SOLICITUD
===================================================== */


window.approveRequest = async function(id){



const doc =

await FIREBASE.db

.collection("requests")

.doc(id)

.get();





if(!doc.exists){

return;

}



const request = doc.data();






const userId =

request.name

.toUpperCase()

.replace(/\s/g,'')

.substring(0,6)

+

Math.floor(

Math.random()*90+10

);







const password =

generatePassword();







const user = {


id:userId,

name:request.name,

lastname:request.lastname,

gender:request.gender,

password:password,

tokens:5,

tokensUsed:0,

attendance:"PENDIENTE",

attendanceDate:"-",

status:"ACTIVE",

role:"GUEST"


};








await FIREBASE.db

.collection("users")

.doc(userId)

.set(user);








await FIREBASE.db

.collection("requests")

.doc(id)

.update({

status:"APPROVED"

});







saveCredential(user);



alert(

"ACCESO CREADO"

);





renderAll();



};










/* =====================================================
   RECHAZAR
===================================================== */


window.rejectRequest = async function(id){



await FIREBASE.db

.collection("requests")

.doc(id)

.update({

status:"REJECTED"

});





renderAll();



};









/* =====================================================
   CREAR USUARIO MANUAL
===================================================== */


async function createUser(){



const user = {


id:

newID.value

.trim()

.toUpperCase(),



name:

newName.value.trim(),



gender:

newGender.value,



password:

newPassword.value.trim(),



tokens:5,

tokensUsed:0,

attendance:"PENDIENTE",

attendanceDate:"-",


status:"ACTIVE",

role:"GUEST"


};








if(

!user.id ||

!user.name ||

!user.password

){


alert(

"COMPLETE TODOS LOS CAMPOS"

);


return;


}








await FIREBASE.db

.collection("users")

.doc(user.id)

.set(user);







saveCredential(user);






document.getElementById(

"adminMessage"

).textContent=

"ACCESO CREADO CORRECTAMENTE";







renderAll();



}









/* =====================================================
   CREDENCIALES
===================================================== */


function saveCredential(user){



lastCredential=user;



localStorage.setItem(

"lastCredential",

JSON.stringify(user)

);



loadLastCredential();



}







function loadLastCredential(){



const user =

JSON.parse(

localStorage.getItem(

"lastCredential"

)

);





if(!user){

return;

}





document.getElementById(

"generatedID"

).textContent=

user.id;





document.getElementById(

"generatedPassword"

).textContent=

user.password;



}









/* =====================================================
   COPIAR
===================================================== */


function copyCredentials(){



const user =

JSON.parse(

localStorage.getItem(

"lastCredential"

)

);





if(!user){

return;

}





navigator.clipboard.writeText(`

IDENTIFICADOR:

${user.id}


CLAVE:

${user.password}

`);




alert(

"CREDENCIALES COPIADAS"

);



}










function generatePassword(){


return Math.random()

.toString(36)

.substring(2,8)

.toUpperCase();


}











async function renderAll(){



await renderStats();

await renderUsers();

await renderRequests();



}











document.addEventListener(

"DOMContentLoaded",

()=>{


document.getElementById(

"logout"

).onclick=

logoutUser;




document.getElementById(

"createUser"

).onclick=

createUser;




document.getElementById(

"copyCredentials"

).onclick=

copyCredentials;



}

);










window.addEventListener(

"databaseReady",

initAdmin

);



})();