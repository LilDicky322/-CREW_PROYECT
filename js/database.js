/* =====================================================
   進化 CREW
   FIREBASE DATABASE CONNECTOR
===================================================== */


(() => {


"use strict";



const DATABASE = {


    users: [],


    config: null,


    loaded:false


};





window.DATABASE = DATABASE;







/* =====================================================
   CARGAR USUARIOS FIRESTORE
===================================================== */


async function loadUsers(){



try{


const snapshot =

await FIREBASE.db

.collection("users")

.get();





DATABASE.users = [];





snapshot.forEach(doc=>{



DATABASE.users.push({

id: doc.id,

...doc.data()

});



});






console.log(

"🔥 FIRESTORE USERS LOADED",

DATABASE.users

);





checkDatabaseStatus();



}

catch(error){



console.error(

"ERROR FIRESTORE USERS",

error

);



}



}









/* =====================================================
   CARGAR CONFIG EVENTO
===================================================== */


async function loadConfig(){



try{



const doc =

await FIREBASE.db

.collection("config")

.doc("event")

.get();





if(doc.exists){



DATABASE.config = {


event: doc.data()



};



}





console.log(

"🔥 EVENT CONFIG LOADED",

DATABASE.config

);





checkDatabaseStatus();



}

catch(error){



console.error(

"ERROR EVENT CONFIG",

error

);



}



}









/* =====================================================
   ESTADO DATABASE
===================================================== */


function checkDatabaseStatus(){



if(

DATABASE.users.length > 0

&&

DATABASE.config

){



DATABASE.loaded=true;





console.log(

"進化 DATABASE ONLINE"

);





window.dispatchEvent(

new Event(

"databaseReady"

)

);



}



}









/* =====================================================
   BUSCAR USUARIO
===================================================== */


window.getUser = function(id){



return DATABASE.users.find(


user =>

user.id === id



);



};









/* =====================================================
   VALIDAR LOGIN
===================================================== */


window.validateUser = function(

id,

password

){



return DATABASE.users.find(


user =>


user.id === id

&&

user.password === password



)

|| null;



};









/* =====================================================
   CONFIG EVENTO
===================================================== */


window.getEventConfig = function(){



return DATABASE.config;



};









/* =====================================================
   ACTUALIZAR USUARIO
===================================================== */


window.updateUser = function(updatedUser){



const index =

DATABASE.users.findIndex(

user =>

user.id === updatedUser.id

);





if(index !== -1){


DATABASE.users[index] = updatedUser;


}



};









/* =====================================================
   INICIO
===================================================== */


async function initializeDatabase(){



await loadUsers();


await loadConfig();



}




initializeDatabase();




})();