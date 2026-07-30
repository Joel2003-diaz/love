const music=document.getElementById("music");
const btn=document.getElementById("play");

btn.onclick=()=>{

music.play();

btn.style.display="none";

};

function crearCorazon(){

const heart=document.createElement("div");

heart.className="floating";

heart.innerHTML="❤";

heart.style.left=Math.random()*100+"vw";

heart.style.fontSize=(20+Math.random()*50)+"px";

heart.style.animationDuration=(4+Math.random()*5)+"s";

document.body.appendChild(heart);

setTimeout(()=>{

heart.remove();

},9000);

}

setInterval(crearCorazon,300);