/* ==========================================
   SAHIL ❤️ SAMIKSHA
   FIRST ENGAGEMENT ANNIVERSARY

   JavaScript Effects
========================================== */



// ===============================
// START BUTTON
// ===============================


const startBtn = document.getElementById("startBtn");

const music = document.getElementById("backgroundMusic");



startBtn.addEventListener("click",()=>{


    // Start Music

    music.play()
    .catch(error=>{

        console.log("Music waiting for user interaction");

    });



    // Scroll to story section

    document.querySelector(".story")
    .scrollIntoView({

        behavior:"smooth"

    });



    createHearts();



});






// ===============================
// FLOATING HEARTS
// ===============================


function createHeart(){


    const heart=document.createElement("div");


    heart.className="heart";


    const hearts=[

        "❤️",
        "💖",
        "💕",
        "🌸",
        "✨"

    ];


    heart.innerHTML=
    hearts[
        Math.floor(Math.random()*hearts.length)
    ];



    heart.style.left=
    Math.random()*100+"vw";



    heart.style.animationDuration=

    (4 + Math.random()*6)+"s";



    heart.style.fontSize=

    (15 + Math.random()*30)+"px";



    document
    .getElementById("hearts-container")
    .appendChild(heart);




    setTimeout(()=>{


        heart.remove();


    },10000);



}



setInterval(createHeart,700);







function createHearts(){


    for(let i=0;i<30;i++){


        setTimeout(()=>{


            createHeart();


        },i*100);


    }


}








// ===============================
// SURPRISE BUTTON
// ===============================


const surpriseBtn =
document.getElementById("surpriseBtn");


const finalMessage =
document.getElementById("finalMessage");



surpriseBtn.addEventListener("click",()=>{


    finalMessage.style.display="block";


    fireworks();



    createHearts();


    window.scrollTo({

        top:
        document.body.scrollHeight,

        behavior:"smooth"

    });



});







// ===============================
// FIREWORK EFFECT
// ===============================


function fireworks(){



    for(let i=0;i<120;i++){



        const fire =
        document.createElement("div");


        fire.className="firework";



        fire.style.left="50%";

        fire.style.top="50%";



        fire.style.background=

        randomColor();



        document.body.appendChild(fire);



        let x =
        (Math.random()-0.5)*700;


        let y =
        (Math.random()-0.5)*700;




        fire.animate(

            [

                {

                    transform:
                    "translate(0,0)",

                    opacity:1

                },


                {

                    transform:
                    `translate(${x}px,${y}px)`,

                    opacity:0

                }

            ],

            {

                duration:1200,

                easing:"ease-out"

            }


        );



        setTimeout(()=>{


            fire.remove();


        },1200);



    }


}







function randomColor(){


    const colors=[

        "#ff1744",

        "#ff4081",

        "#ffd700",

        "#00e5ff",

        "#76ff03",

        "#ffffff"

    ];


    return colors[
        Math.floor(
            Math.random()*colors.length
        )
    ];



}








// ===============================
// IMAGE CLICK ZOOM EFFECT
// ===============================


const images =
document.querySelectorAll(".photo-card img");



images.forEach(img=>{


    img.addEventListener("click",()=>{


        img.classList.toggle("zoom");


    });


});








// ===============================
// SCROLL REVEAL EFFECT
// ===============================


const sections =
document.querySelectorAll(".section");



window.addEventListener("scroll",()=>{


    sections.forEach(section=>{


        const position =
        section.getBoundingClientRect()
        .top;


        if(position < window.innerHeight-100){


            section.style.opacity="1";


            section.style.transform=
            "translateY(0)";


        }



    });



});



// Initial section animation


sections.forEach(section=>{


    section.style.opacity="0";


    section.style.transform=
    "translateY(50px)";


    section.style.transition=
    "all 1s ease";


});







console.log(
"❤️ Sahil & Samiksha Anniversary Website Loaded ❤️"
);