const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");

let yesScale = 1;

function moveNoButton() {

    const container = document.querySelector(".container");

    const maxX =
        container.clientWidth -
        noBtn.offsetWidth -
        20;

    const maxY =
        container.clientHeight -
        noBtn.offsetHeight -
        20;

    const randomX =
        Math.random() * maxX;

    const randomY =
        Math.random() * maxY;

    noBtn.style.position = "absolute";
    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY + "px";

    yesScale += 0.05;

    yesBtn.style.transform =
        `scale(${yesScale})`;
}

noBtn.addEventListener(
    "mouseover",
    moveNoButton
);

yesBtn.addEventListener("click", () => {

    const gifs = [
        "gif1.gif",
        "gif2.gif",
        "gif3.gif",
        "gif4.gif"
    ];

    let current = 0;

    document.body.innerHTML = `
        <div class="success-page">
            <img
                id="gifDisplay"
                src="${gifs[0]}"
                class="success-cat"
                alt="Cat">
        </div>
    `;

    const gifDisplay =
        document.getElementById("gifDisplay");

    const sequence = setInterval(() => {

        current++;

        if(current < gifs.length){

            gifDisplay.src =
                gifs[current];

        }else{

            clearInterval(sequence);

            document.body.innerHTML = `
                <div class="success-page">

                    <img
                        src="gif4.gif"
                        class="success-cat"
                        alt="Cat">

                    <h1>YAYYYYY ❤️</h1>

                    <p>You made my day 💖</p>

                </div>
            `;

            if(typeof confetti === "function"){
                confetti({
                    particleCount:250,
                    spread:150
                });
            }

            createHearts();
        }

    }, 3000);

});

function createHearts(){

    setInterval(() => {

        const heart =
            document.createElement("div");

        heart.innerHTML = "💖";

        heart.classList.add("heart");

        heart.style.position = "absolute";

        heart.style.left =
            Math.random() *
            window.innerWidth + "px";

        heart.style.top =
            window.innerHeight + "px";

        heart.style.fontSize = "30px";

        document.body.appendChild(
            heart
        );

        let pos =
            window.innerHeight;

        const animation =
            setInterval(() => {

                pos -= 5;

                heart.style.top =
                    pos + "px";

                if(pos < -50){

                    clearInterval(
                        animation
                    );

                    heart.remove();
                }

            },20);

    },300);
}