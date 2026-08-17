function showMessage() {

    alert("Welcome to our Department!");

}

window.addEventListener("load", function () {

    const music = document.getElementById("bgMusic");

    music.volume = 0.25;

    music.play()
        .then(() => {
            console.log("Music started");
        })
        .catch(() => {
            console.log("Autoplay blocked by browser");
        });

});