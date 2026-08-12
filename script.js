// ===============================
// LETTER CONTENT
// ===============================

const letter = `My Dear Malkin, My Sweet Kaju Katli, My Rasgulla, My Ladoo ❤️

First of all...

Happy Birthday To The Most Precious Person In My Life. 🎂❤️

Aaj ka din mere liye sirf ek date nahi hai. Aaj wo din hai jab humko ek aisi ladki mili jo na sirf khoobsurat hai, balki strong bhi hai, caring bhi hai, hardworking bhi hai, aur dil se bahut special bhi hai.🤌🏻🧿

Kabhi kabhi hum sochte hai ki life kitna ajeeb hota hai. Hazaron log milte hain, hazaron chehre dikhte hain, lekin kuch hi log aise hote hain jo dil ke itne kareeb aa jaate hain ki unke bina din adhura lagne lagta hai. Aap unhi special logon mein se ek ho.💖

Meri Sweet Kaju Katli ❤️,

Apke saath ki har ek baat, har conversation, har chhoti si memory mere liye important hai. Shayad apko lagta ho ki kuch moments normal the, lekin mere liye woh moments special memories ban gaye.

Meri Rasgulla ❤️,

Hum jaante hai ki aap apne goals ke liye kitna mehnat karte he. Har struggle, har challenge, har difficult day ke baad bhi aap khadi rehti he aur aage badhte he. Aur sach kahe toh ye baat humko apka aur bhi respect karne par majboor karta hai.

Aap sirf ek achha insaan nahi he.

Aap mera inspiration he.

Aap hi determination he.

Aap woh smile he jo bura din ko bhi bahut better bana deta hai.

Aur aap woh wajah ho jo kabhi kabhi bina kisi reason ke bhi chehre par smile le aati hai. ❤️

Meri Ladoo ❤️🧿,

Agar humko apka ek quality choose karna pade, toh hum shayad kabhi choose hi na kar paye. Kyunki apka har baat apne aap mein hi special hai.

Apka mere liye care.

Apka cute sa innocence.

Apka bhutki don wala attitude.

Apka mehnat.

Aur kabhi kabhi apka woh Malkin wala hukm chalana bhi. 😌❤️

Haa wo baat alag he, hukum chalta apka hi he.

Meri Rasmalai jaisi Malkin ❤️,

Aaj apka birthday hai aur humko bas itna kehna he ki aap jitna happiness deserve karte he, utna shayad words mein express bhi nahi kiya ja sakta. ✨

Aur mera ashirvad he ki apka har ek dream complete ho. 😊

Apka har goals achieve ho.

Aap hamesha healthy raho.

Aap hamesha smile karte rha karo.

Aur life apko wahi sab de jo aap sach mein deserve karte he.

Aaj ke din ek promise bhi...

Chahe life kitni busy ho jaaye, kitne challenges aa jaayein, kitni responsibilities aa jaayein...

Apka importance kabhi kam nahi hogi aur na hi hua he. ❤️

Aur jab bhi iss letter ko dobara padhiyega, hum chahte he ki apko yaad rahe ki duniya mein ek banda aisa bhi hai jo apka happiness ko genuinely important maanta hai.

Happy Birthday Once Again, My Sweet Kaju Katli ❤️

Happy Birthday, My Rasgulla jaisa Bachaa ❤️

Happy Birthday, My Ladoo Rani ❤️

Happy Birthday, My Malkin ❤️

May your smile always stay bright.

May your heart always stay happy.

And may this year become one of the most beautiful chapters of your life. ❤️✨

With Lots Of Love, Care, Respect, Wishes And Endless Smiles,

❤️ Yours Forever,
fill the blanks __________________with yourself and reply on chat who i am for you !❤️

Aur ek akhri baat...

Hamesha yaad rakhiyga, har us jagah pe jaha par sab sath chhod denge, apka apna bhi...

Hum us jagah par apko apne se itna kareeb rakhenge ki koi bhi apko kuch nahi kar payega.

Meri Butkhi Baacha... 😁💖`;
const startBtn = document.getElementById("startBtn");

const startScreen = document.getElementById("startScreen");
const loadingScreen = document.getElementById("loadingScreen");

const music = document.getElementById("bgMusic");

const typingSound = document.getElementById("typingSound");

typingSound.volume = 0.25;

const heartsContainer = document.getElementById("floating-hearts");

// Floating Hearts

function createFloatingHeart(){

const heart=document.createElement("div");

heart.className="float-heart";

const hearts=["❤️","💖","💕","💗","💓"];

heart.innerHTML=hearts[Math.floor(Math.random()*hearts.length)];

heart.style.left=Math.random()*100+"vw";

heart.style.fontSize=(18+Math.random()*22)+"px";

heart.style.animationDuration=(5+Math.random()*4)+"s";

heartsContainer.appendChild(heart);

setTimeout(()=>{

heart.remove();

},9000);

}

setInterval(createFloatingHeart,500);

// Start Button

startBtn.addEventListener("click",()=>{

music.play().catch(()=>{});

typingSound.volume = 1;
typingSound.currentTime = 0;

typingSound.play().then(()=>{
    console.log("Typing sound working");
}).catch(err=>{
    console.log(err);
});

startScreen.style.display="none";

loadingScreen.style.display="flex";

setTimeout(()=>{

loadingScreen.style.display="none";

passwordPage.style.display="flex";

},5000);

});

const passwordPage=document.getElementById("passwordPage");


const realPassword="01072024";

const passwordBtn=document.getElementById("passwordBtn");

passwordBtn.addEventListener("click",()=>{

const input=document.getElementById("passwordInput").value;

const msg=document.getElementById("passwordMsg");

if(input===realPassword){

msg.innerHTML="Correct Password 💘❤️";

setTimeout(()=>{

passwordPage.style.display="none";

document.getElementById("envelopePage").style.display="flex";

},1000);

}
else{

msg.innerHTML="Wrong Password 😆😜";

}

});

const envelope=document.getElementById("envelope");

let clickCount=0;

envelope.addEventListener("click",()=>{

clickCount++;

if(clickCount===1){

envelope.classList.add("open1");

}

else if(clickCount===2){

envelope.classList.remove("open1");

envelope.classList.add("open2");

envelope.style.pointerEvents="none";

setTimeout(()=>{

document.getElementById("envelopePage").style.display="none";

document.getElementById("letterPage").style.display="flex";

letterBox.innerHTML = "";
index = 0;

nextBtn.classList.remove("show-next");

typeLetter();

},1500);

}

});

const letterBox = document.getElementById("letterText");
const nextBtn=document.getElementById("nextBtn");
nextBtn.classList.remove("show-next");

nextBtn.addEventListener("click",()=>{

document.getElementById("letterPage").style.display="none";

galleryPage.style.display="flex";

currentPhoto = 0;

showPhoto();

});

// ===============================
// TYPEWRITER
// ===============================

let index = 0;

function typeLetter(){

    if(index >= letter.length){

        letterBox.innerHTML =
        letter +
        '<span class="cursor"></span>';

        setTimeout(()=>{

    document
    .getElementById("continueText")
    .classList.add("show");

},500);

setTimeout(()=>{

    nextBtn.classList.add("show-next");

},2000);

return;

    }

    const currentText = letter.substring(0,index+1);

    letterBox.innerHTML =
    currentText +
    '<span class="cursor"></span>';

    // Har 3rd character par sound
    if(index % 3 === 0){

        console.log("Typing Sound Triggered");

        typingSound.currentTime = 0;

        typingSound.play().catch(()=>{});

    }

    index++;

    letterBox.scrollTop = letterBox.scrollHeight;

    setTimeout(typeLetter,40);

}
/* =============================== */
/* PREMIUM PHOTO GALLERY JS */
/* =============================== */


const galleryPage = document.getElementById("galleryPage");

const galleryImage = document.getElementById("galleryImage");

const galleryCaption = document.getElementById("galleryCaption");

const photoCount = document.getElementById("photoCount");

const prevPhoto = document.getElementById("prevPhoto");

const nextPhoto = document.getElementById("nextPhoto");

const continueGallery = document.getElementById("continueGallery");


const galleryPhotos = [

{
image:"images/gallery1.jpg",
caption:"Our Beautiful Beginning ❤️"
},

{
image:"images/gallery2.jpg",
caption:"One Of My Favourite Memories 💖"
},

{
image:"images/gallery3.jpg",
caption:"Your Beautiful Smile ❤️"
},

{
image:"images/gallery4.jpg",
caption:"Forever Special Moment 🧿"
},

{
image:"images/gallery5.jpg",
caption:"Our Smile ❤️"
},

{
image:"images/gallery6.jpg",
caption:"My Favourite Memory 🥹"
},

{
image:"images/gallery7.jpg",
caption:"Forever Us 💕"
},

{
image:"images/gallery8.jpg",
caption:"Endless Love ❤️"
}

];


let currentPhoto = 0;


function showPhoto(){

galleryImage.style.opacity="0";


setTimeout(()=>{

galleryImage.src = galleryPhotos[currentPhoto].image;

galleryCaption.innerHTML =
galleryPhotos[currentPhoto].caption;


photoCount.innerHTML =
`${currentPhoto+1} / ${galleryPhotos.length}`;


galleryImage.style.opacity="1";


},300);

}



nextPhoto.addEventListener("click",()=>{

currentPhoto++;

if(currentPhoto >= galleryPhotos.length){

currentPhoto=0;

}

showPhoto();

});



prevPhoto.addEventListener("click",()=>{

currentPhoto--;

if(currentPhoto < 0){

currentPhoto=galleryPhotos.length-1;

}

showPhoto();

});



continueGallery.addEventListener("click",()=>{

});

/* =============================== */
/* MEMORY TIMELINE CONNECTION */
/* =============================== */

const timelinePage = document.getElementById("timelinePage");


continueGallery.addEventListener("click",()=>{

galleryPage.style.display="none";

timelinePage.style.display="block";

});

/* =============================== */
/* TIMELINE TO FINAL CHAPTER */
/* =============================== */


const finalSurpriseBtn =
document.getElementById("finalSurpriseBtn");


const finalChapterPage =
document.getElementById("finalChapterPage");



finalSurpriseBtn.addEventListener("click",()=>{


timelinePage.style.display="none";


finalChapterPage.style.display="flex";


});

/* =============================== */
/* FINAL CHAPTER TO CELEBRATION */
/* =============================== */


const startCelebrationBtn =
document.getElementById("startCelebrationBtn");


const celebrationPage =
document.getElementById("celebrationPage");



startCelebrationBtn.addEventListener("click",()=>{


finalChapterPage.style.display="none";


celebrationPage.style.display="flex";


});

/* =============================== */
/* PREMIUM CAKE CELEBRATION JS */
/* =============================== */


const cakeStage = document.getElementById("cakeStage");

const birthdayMessage = 
document.getElementById("birthdayMessage");


cakeStage.addEventListener("click",()=>{


cakeStage.classList.add("cake-pop");

cakeStage.classList.add("magic");


// sparkle explosion

for(let i=0;i<25;i++){


const sparkle=document.createElement("div");


sparkle.className="sparkle";

sparkle.innerHTML="✨";


sparkle.style.left="50%";

sparkle.style.top="50%";


sparkle.style.setProperty(
"--x",
(Math.random()*400-200)+"px"
);


sparkle.style.setProperty(
"--y",
(Math.random()*400-200)+"px"
);


cakeStage.appendChild(sparkle);



setTimeout(()=>{

sparkle.remove();

},1500);


}


// Confetti explosion

for(let i=0;i<40;i++){


const confetti=document.createElement("div");


confetti.className="confetti";


confetti.style.setProperty(
"--x",
(Math.random()*700-350)+"px"
);


confetti.style.setProperty(
"--y",
(Math.random()*700-350)+"px"
);


const colors=[
"#ff4f81",
"#ffd700",
"#ffffff",
"#ffb6d9"
];


confetti.style.background =
colors[Math.floor(Math.random()*colors.length)];


cakeStage.appendChild(confetti);



setTimeout(()=>{

confetti.remove();

},2000);


}



// Heart explosion

for(let i=0;i<15;i++){


const heart=document.createElement("div");


heart.className="heart-pop";

heart.innerHTML="❤️";


heart.style.left="50%";

heart.style.top="50%";


heart.style.setProperty(
"--x",
(Math.random()*500-250)+"px"
);


heart.style.setProperty(
"--y",
(Math.random()*500-250)+"px"
);



cakeStage.appendChild(heart);



setTimeout(()=>{

heart.remove();

},2000);


}


// birthday message

setTimeout(()=>{

    birthdayMessage.style.opacity = "1";
    birthdayMessage.style.transform = "translateY(0)";


    // 1 second baad gift button appear hoga

    setTimeout(()=>{

        giftBtn.classList.add("show-gift-button");

    },1000);

},700);



});

// ===============================
// FINAL GIFT PAGE CONNECTION
// ===============================


const giftBtn = document.getElementById("giftBtn");

const giftPage = document.getElementById("giftPage");


giftBtn.addEventListener("click",()=>{


document.getElementById("celebrationPage").style.display="none";


giftPage.style.display="flex";


});

// ===============================
// GIFT BOX OPEN
// ===============================

const giftBox = document.getElementById("giftBox");
const giftReveal = document.getElementById("giftReveal");

/*
giftBox.addEventListener("click", () => {

    giftBox.classList.add("open");

   setTimeout(() => {

    giftReveal.classList.add("show");

}, 900);

});
*/

// ===============================
// PREMIUM GIFT START
// ===============================

// ===============================
// PREMIUM GIFT START BUTTON
// ===============================

const giftStartBtn = document.getElementById("giftStartBtn");

let giftReady = false;

let buttonAttempts = 0;


// =================================
// BUTTON APPEARS AFTER 2 SECONDS
// =================================

setTimeout(() => {

    giftStartBtn.classList.add("show");

}, 2000);


// =================================
// BUTTON CLICK / ESCAPE SYSTEM
// =================================

giftStartBtn.addEventListener("click", () => {

    buttonAttempts++;

    // =================================
    // FIRST 4 ATTEMPTS
    // BUTTON ESCAPES
    // =================================

    if(buttonAttempts <= 4){

        const maxX = Math.max(
            40,
            window.innerWidth - giftStartBtn.offsetWidth - 40
        );

        const maxY = Math.max(
            40,
            window.innerHeight - giftStartBtn.offsetHeight - 40
        );


        const randomX =
            40 + Math.random() * (maxX - 40);

        const randomY =
            40 + Math.random() * (maxY - 40);


        // Make button free from normal layout
        giftStartBtn.style.position = "fixed";

        giftStartBtn.style.left = randomX + "px";

        giftStartBtn.style.top = randomY + "px";


        // Jump animation
        giftStartBtn.classList.remove("button-jump");

        void giftStartBtn.offsetWidth;

        giftStartBtn.classList.add("button-jump");


        // Change text depending on attempt
        if(buttonAttempts === 1){

            giftStartBtn.innerHTML =
                "😜 Catch Me!";

        }

        else if(buttonAttempts === 2){

            giftStartBtn.innerHTML =
                "😂 Not Yet!";

        }

        else if(buttonAttempts === 3){

            giftStartBtn.innerHTML =
                "🙈 Almost!";

        }

        else if(buttonAttempts === 4){

            giftStartBtn.innerHTML =
                "😈 One Last Try!";

        }


        return;
    }


    // =================================
    // 5TH ATTEMPT — SUCCESS
    // =================================

    if(buttonAttempts === 5){

        giftStartBtn.innerHTML =
            "✨ Open Your Surprise ✨";


        // Return button to normal center position
        giftStartBtn.style.position = "relative";

        giftStartBtn.style.left = "";

        giftStartBtn.style.top = "";


        // Small success animation
        giftStartBtn.classList.remove("button-jump");

        void giftStartBtn.offsetWidth;

        giftStartBtn.classList.add("button-jump");


        // Hide button
        setTimeout(() => {

            giftStartBtn.style.opacity = "0";

            giftStartBtn.style.pointerEvents = "none";

            giftStartBtn.style.visibility = "hidden";

        }, 500);


        // Gift becomes active
        giftBox.classList.add("gift-ready");

        giftReady = true;

    }

});

// ===============================
// PREMIUM GIFT TAP SYSTEM
// ===============================

let giftTap = 0;

giftBox.addEventListener("click", () => {

    if (!giftReady) return;

    giftTap++;

    if (giftTap === 1) {

        giftBox.classList.remove("gift-shake1");
        void giftBox.offsetWidth;
        giftBox.classList.add("gift-shake1");

    }

    else if (giftTap === 2) {

        giftBox.classList.remove("gift-shake2");
        void giftBox.offsetWidth;
        giftBox.classList.add("gift-shake2");

    }

    else if (giftTap === 3) {

        giftBox.classList.add("gift-shake3");

       // White Flash
const flash = document.getElementById("flash");

flash.classList.remove("show");
void flash.offsetWidth;
flash.classList.add("show");


// Shockwave
const shock = document.createElement("div");

shock.className = "shockwave";

giftBox.parentElement.appendChild(shock);

setTimeout(() => {

    shock.remove();

},800); 

        setTimeout(() => {

    giftBox.classList.remove("gift-shake3");

    for(let i=0;i<120;i++){

    const spark=document.createElement("div");

    spark.className="spark";

    const angle=Math.random()*Math.PI*2;
    const distance=120+Math.random()*220;

    spark.style.setProperty(
        "--x",
        Math.cos(angle)*distance+"px"
    );

    spark.style.setProperty(
        "--y",
        Math.sin(angle)*distance+"px"
    );

    giftBox.parentElement.appendChild(spark);

    setTimeout(()=>{
        spark.remove();
    },1200);

    }

    // ===============================
// FIREWORK BURSTS
// ===============================

for(let burst=0; burst<4; burst++){

    const baseAngle = burst * 90;

    for(let i=0;i<28;i++){

        const fw = document.createElement("div");

        fw.className = "firework";

        const angle =
        (baseAngle + Math.random()*70 - 35) * Math.PI / 180;

        const distance =
        120 + Math.random()*120;

        fw.style.background =
        ["#ffd54f","#ffffff","#ff80ab","#90caf9"]
        [Math.floor(Math.random()*4)];

        fw.style.setProperty(
            "--x",
            Math.cos(angle)*distance + "px"
        );

        fw.style.setProperty(
            "--y",
            Math.sin(angle)*distance + "px"
        );

        giftBox.parentElement.appendChild(fw);

        setTimeout(()=>{
            fw.remove();
        },900);

    }

}

// SMOKE + GIFT DISSOLVE
// ===============================

// Smoke particles

for(let i=0;i<25;i++){

    const smoke=document.createElement("div");

    smoke.className="smoke-particle";

    smoke.style.setProperty(
        "--x",
        (Math.random()*220-110)+"px"
    );

    smoke.style.setProperty(
        "--y",
        (-80-Math.random()*160)+"px"
    );

    giftBox.parentElement.appendChild(smoke);

    setTimeout(()=>{
        smoke.remove();
    },1500);

}


// Gift dissolve

giftBox.classList.add("gift-disappear");

document.querySelector(".gift-title")
    .classList.add("gift-title-disappear");

    // Secret Message Reveal

setTimeout(() => {

    giftReveal.classList.add("show");

}, 900);

     },2500);

    }

});

