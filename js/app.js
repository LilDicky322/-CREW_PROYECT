/* =====================================================
   進化 CREW
   MAIN SYSTEM CONTROLLER
===================================================== */


(() => {


"use strict";



const SYSTEM = {


    name:"進化 CREW",


    version:"2.0"


};







/* =====================================================
   SISTEMA ONLINE
===================================================== */


function systemOnline(){


console.log(

`
========================

${SYSTEM.name}

SYSTEM ONLINE

VERSION ${SYSTEM.version}

========================
`

);



}








/* =====================================================
   LIMPIAR DATOS DE PRUEBA
===================================================== */


function clearTestData(){


localStorage.removeItem(

"referralRequests"

);



localStorage.removeItem(

"createdUsers"

);



localStorage.removeItem(

"tokenUpdates"

);



console.log(

"TEST DATA CLEARED"

);



}








/* =====================================================
   EXPONER FUNCIONES
===================================================== */


window.EVOLVE = {


systemOnline,


clearTestData


};








window.addEventListener(

"load",

()=>{


systemOnline();



}

);



})();