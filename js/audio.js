/* =====================================================
   進化 CREW
   DIGITAL AUDIO SYSTEM
===================================================== */


(() => {


"use strict";



let audioContext;



function initAudio(){



    if(!audioContext){


        audioContext =

        new (

        window.AudioContext ||

        window.webkitAudioContext

        )();



    }


}







/* =====================================================
   CREAR SONIDO DIGITAL
===================================================== */


function digitalBeep(

frequency = 600,

duration = 0.08

){



    initAudio();



    const oscillator =

    audioContext.createOscillator();



    const gain =

    audioContext.createGain();





    oscillator.type="sine";



    oscillator.frequency.value=

    frequency;





    gain.gain.value=

    0.08;





    oscillator.connect(gain);



    gain.connect(

    audioContext.destination

    );





    oscillator.start();





    oscillator.stop(

        audioContext.currentTime

        +

        duration

    );



}








/* =====================================================
   SONIDO DE ACCESO
===================================================== */


window.addEventListener(

"accessGranted",

()=>{


    digitalBeep(900,0.12);


    setTimeout(()=>{


        digitalBeep(1200,0.15);


    },150);



});









/* =====================================================
   ESCANEO UBICACION
===================================================== */


window.addEventListener(

"scanLocation",

()=>{


    digitalBeep(500,0.08);



    setTimeout(()=>{


        digitalBeep(700,0.08);



    },150);



});









/* =====================================================
   CONFIRMACION
===================================================== */


window.addEventListener(

"attendanceConfirmed",

()=>{


    digitalBeep(800,0.1);



    setTimeout(()=>{


        digitalBeep(1100,0.15);



    },200);



});








/* =====================================================
   SONIDO INICIAL
===================================================== */


window.addEventListener(

"load",

()=>{


console.log(

"AUDIO SYSTEM READY"

);


});





})();