/* =====================================================
   進化 CREW
   DIGITAL MATRIX SYSTEM
===================================================== */


(() => {


"use strict";



const canvas = document.createElement(
"canvas"
);



const ctx = canvas.getContext(
"2d"
);



document.body.appendChild(
canvas
);



canvas.id="matrixCanvas";





canvas.style.position="fixed";

canvas.style.top="0";

canvas.style.left="0";

canvas.style.width="100%";

canvas.style.height="100%";

canvas.style.pointerEvents="none";

canvas.style.zIndex="1";

canvas.style.opacity="0.35";







function resize(){


canvas.width =
window.innerWidth;


canvas.height =
window.innerHeight;


}



window.addEventListener(
"resize",
resize
);



resize();







/* =====================================================
   CARACTERES DIGITALES
===================================================== */


const characters =

"01アイウエオカキクケコ進化SYSTEMACCESS";





const fontSize = 18;


let columns =

canvas.width / fontSize;



let drops=[];






function initialize(){


columns =

Math.floor(

canvas.width / fontSize

);



drops=[];



for(
let i=0;

i<columns;

i++

){


drops[i]=

Math.random()

*

canvas.height;

}



}



initialize();









/* =====================================================
   LLUVIA DIGITAL ROSA
===================================================== */


function drawMatrix(){



ctx.fillStyle=

"rgba(5,0,10,0.12)";



ctx.fillRect(

0,

0,

canvas.width,

canvas.height

);






ctx.font =

fontSize+"px monospace";





ctx.fillStyle=

"#ff2da8";







drops.forEach(

(y,index)=>{



const text =

characters[

Math.floor(

Math.random()

*

characters.length

)

];





ctx.shadowBlur=15;

ctx.shadowColor="#ff2da8";





ctx.fillText(

text,

index*fontSize,

y

);





if(

y >

canvas.height

&&

Math.random()>0.975

){


drops[index]=0;


}





drops[index]+=fontSize;



}

);





}



setInterval(

drawMatrix,

50

);










/* =====================================================
   EFECTO SCANLINES CRT
===================================================== */


const scanlines =

document.createElement(

"div"

);



scanlines.className=

"scanlines";



document.body.appendChild(

scanlines

);









/* =====================================================
   GLITCH DIGITAL
===================================================== */


function glitch(){



document.body.classList.add(

"digital-glitch"

);




setTimeout(()=>{


document.body.classList.remove(

"digital-glitch"

);


},120);



}



setInterval(

glitch,

5000

);







/* =====================================================
   EVENTOS
===================================================== */


window.addEventListener(

"accessGranted",

()=>{


glitch();



});





})();