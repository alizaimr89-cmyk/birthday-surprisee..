// Loading Screen

setTimeout(() => {

document.getElementById("loading").style.display = "none";

document.getElementById("main").style.display = "block";

}, 3000);


function startSurprise(){

let music = document.getElementById("music");
music.play()

document.getElementById("main").innerHTML = `

<div class="page">

<h1>🎂 Happy Birthday 🎂</h1>

<img src="cake.jpg" class="cake">

<p class="msg">
Today is all about smiles, happiness and beautiful memories. 💖
</p>

<button onclick="nextPage()">Next ➜</button>

</div>

`;

}



// Next Page

function nextPage(){
   let music = document.getElementById("music");
if (music) {
    music.play();
} 

document.getElementById("main").innerHTML = `

<div class="gallery fade">

<h1>Our Memories 📸</h1>

<div class="slider">

<img id="slide" src="pic1.jpg">

</div>

</div>

`;
let images=[
"pic1.jpg",
"pic2.jpg",
"pic3.jpg",
"pic4.jpg",
"pic5.jpg",
"pic6.jpg"
];

let i=0;

let slide=document.getElementById("slide");

let slideshow=setInterval(()=>{

i++;

if(i>=images.length){

clearInterval(slideshow);

// 2 second baad Special Surprise page khul jayega
setTimeout(()=>{
specialSurprise();
},2000);

return;

}

slide.src=images[i];

},2000);

}

// Floating Hearts

setInterval(createHeart,300);

function createHeart(){

const heart=document.createElement("div");

heart.className="heart";

heart.innerHTML="💖";

heart.style.left=Math.random()*100+"vw";

heart.style.fontSize=(20+Math.random()*25)+"px";

document.body.appendChild(heart);

setTimeout(()=>{

heart.remove();

},6000);

}
// Confetti Effect

function confetti(){

for(let i=0;i<80;i++){

let c=document.createElement("div");

c.innerHTML="🎉";

c.style.position="fixed";

c.style.left=Math.random()*100+"vw";

c.style.top="-20px";

c.style.fontSize=(20+Math.random()*20)+"px";

c.style.animation="fall "+(3+Math.random()*3)+"s linear";

document.body.appendChild(c);

setTimeout(()=>{

c.remove();

},6000);

}

}

setTimeout(confetti,5000);  
function specialSurprise(){

let music = document.getElementById("music");
if (music) {
    music.play();
}

document.getElementById("main").innerHTML = `

<div class="special-page fade">

<h1>🎁 A Special Surprise 🎁</h1>

<h2>💖 Happy Birthday! 💖</h2>

<p>
Happy Birthday Mama ❤️<br><br>

Thank you for every sacrifice, every prayer and every smile.<br>
May Allah bless you with health, happiness and a long beautiful life.<br>
Love you forever. 💕<br>
— Your Daughter 🎂🎈<br><br>

✨ Happy Birthday Once Again! ✨
</p>

<h2>🎂 Have the Best Day Ever! 🎂</h2>

<button onclick="location.reload()">
💖 Watch Again 💖
</button>

</div>

`;

}