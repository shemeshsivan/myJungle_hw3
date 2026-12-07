var animals = [
    { name: "bear",     key: "A" },
    { name: "panther",  key: "S" },
    { name: "tiger",    key: "D" },
    { name: "python",   key: "F" },
    { name: "wolf",     key: "G" },
    { name: "elephant", key: "H" },
    { name: "monkey",   key: "J" },
    { name: "kite",     key: "K" }
];
var soundCount = 0;
var isMusicPlaying = false;
var backgroundMusic = new Audio("sounds/background.mp3");
backgroundMusic.loop = true;
backgroundMusic.volume = 0.3;

function playAnimalSound(animal) {
    var sound = new Audio("sounds/" + animal.name + ".mp3");
    sound.play();
    soundCount++;
    document.getElementById("soundCounter").innerHTML = soundCount;
    animateCard(animal.name);
}

function animateCard(animalName) {
    var card = document.getElementById(animalName);
    card.classList.add("playing");
    // אלמנט שלא למדנו בכיתה: setTimeout - מריץ פונקציה אחרי זמן שקבעתי (500 = חצי שנייה).
    // כאן הוא מוריד את האנימציה מהכרטיס אחרי חצי שנייה.
    setTimeout(function () {
        card.classList.remove("playing");
    }, 500);
}

function findAnimalByName(animalName) {
    for (var animal of animals) {
        if (animal.name == animalName) {
            return animal;
        }
    }
    return null;
}

function findAnimalByKey(keyCode) {
    for (var animal of animals) {
        if ("Key" + animal.key == keyCode) {
            return animal;
        }
    }
    return null;
}

function startBackgroundMusic() {
    backgroundMusic.play()
        .then(function () {
            isMusicPlaying = true;
            updateMusicButton();
        })
        .catch(function () {
            document.getElementById("musicMessage").classList.remove("hidden");
            document.addEventListener("click", startMusicAfterBlock, { once: true });
            document.addEventListener("keydown", startMusicAfterBlock, { once: true });
        });
}

function startMusicAfterBlock(event) {

    if (event.target.id == "musicButton" || isMusicPlaying) {
        return;
    }
    backgroundMusic.play();
    isMusicPlaying = true;
    updateMusicButton();
    document.getElementById("musicMessage").classList.add("hidden");
}

function updateMusicButton() {
    var button = document.getElementById("musicButton");
    if (isMusicPlaying) {
        button.innerHTML = "🔇 השתק מוזיקה";
    } else {
        button.innerHTML = "🎵 הפעל מוזיקה";
    }
}

function toggleMusic() {
    if (isMusicPlaying) {
        backgroundMusic.pause();
        isMusicPlaying = false;
    } else {
        backgroundMusic.play();
        isMusicPlaying = true;
        document.getElementById("musicMessage").classList.add("hidden");
    }
    updateMusicButton();
}


var cards = document.getElementsByClassName("animalCard");

for (var card of cards) {
    card.addEventListener("click", function () {
        var animal = findAnimalByName(this.id);
        if (animal != null) {
            playAnimalSound(animal);
        }
    });
}

document.addEventListener("keydown", function (event) {
    var animal = findAnimalByKey(event.code);
    if (animal != null) {
        playAnimalSound(animal);
    }
});

document.getElementById("musicButton").addEventListener("click", toggleMusic);

window.addEventListener("load", startBackgroundMusic);
