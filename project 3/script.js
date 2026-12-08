let currentScene = 1;
let packed = [];

let itemPacked = [false, false, false];
let explored = [false, false, false];
let revisited = [false, false, false];

let exploredCount = 0;
let revisitedCount = 0;

let soundOn = false;

let flightTimer;
let memoryTimer;
let flightProgress = 0;

let names = ["The city I know", "The streets I remember", "The taste of home"];

let pictures = [
  "images/pakistan.jpg",
  "images/memory.jpg",
  "images/traditional food.jpg",
];

let memories = [
  "The familiar skyline of Lahore reminds me of the person I was before leaving.",

  "The sounds of the street bring back ordinary days that did not feel special at the time.",

  "A familiar meal can make a place thousands of kilometres away feel close again.",
];

let life = [
  "University brings new opportunities, but finding your place takes time.",

  "An apartment gives you independence. It also takes time to make it feel like home.",

  "Even the weather reminds you that everyday life has changed. Look at the live temperatures.",
];

let lifePictures = [
  "images/university.jpeg",
  "images/apartment.jpg",
  "images/weather.jpg",
];

let colours = ["#f0dfc5", "#263e50", "#dce8ee", "#dce8ee", "#dfddd3"];

let places = [
  "Lahore · Departure",
  "In transit · The journey",
  "Toronto · Arrival",
  "Lahore and Toronto · Memories",
  "Both worlds · Belonging",
];

function showScene(number) {
  for (let i = 1; i <= 5; i++) {
    document.getElementById("scene" + i).style.display = "none";
  }

  document.getElementById("scene" + number).style.display = "block";

  document.getElementById("stageNumber").innerHTML = "0" + number + " / 05";

  document.getElementById("footerPlace").innerHTML = places[number - 1];

  document.body.style.backgroundColor = colours[number - 1];

  document.body.style.color = "#30271f";

  document.getElementById("soundButton").style.display = "inline-block";

  currentScene = number;

  if (number === 1) {
    setSound("audio/pakistan.mp3");
  } else if (number === 2) {
    document.body.style.color = "#ffffff";

    setSound("audio/airplane.mp3");
  } else if (number === 3) {
    setSound("audio/canada.mp3");

    getWeather();
  } else if (number === 4) {
    setSound("audio/canada.mp3");
  } else if (number === 5) {
    clearTimeout(memoryTimer);

    audio.pause();

    soundOn = false;

    document.getElementById("soundButton").innerHTML = "Sound: off";

    document.getElementById("soundButton").style.display = "none";

    drawWorlds();
  }
}

let audio = document.getElementById("sound");

let audioPath = "audio/pakistan.mp3";

audio.src = audioPath;

audio.volume = 0.35;

function setSound(path) {
  if (audioPath !== path) {
    audio.pause();

    audio.src = path;

    audioPath = path;
  }

  if (soundOn) {
    audio.play();
  }
}

function toggleSound() {
  if (soundOn) {
    soundOn = false;

    audio.pause();

    document.getElementById("soundButton").innerHTML = "Sound: off";
  } else {
    soundOn = true;

    audio.play();

    document.getElementById("soundButton").innerHTML = "Sound: on";
  }
}

function packItem(index) {
  if (itemPacked[index] === false) {
    itemPacked[index] = true;

    packed.push(index);

    document.getElementById("item" + index).style.display = "none";

    document.getElementById("packMessage").innerHTML = memories[index];

    document.getElementById("packedCount").innerHTML =
      packed.length + " / 3 memories packed";

    document.getElementById("packBar").style.width =
      (packed.length * 100) / 3 + "%";
  }

  if (packed.length === 3) {
    document.getElementById("closeSuitcase").style.display = "inline-block";
  }
}

function startJourney() {
  if (packed.length === 3 && currentScene === 1) {
    flightProgress = 0;

    document.getElementById("plane").style.left = "0%";

    document.getElementById("flightBar").style.width = "0%";

    document.getElementById("flightProgress").innerHTML = "0% of the way";

    document.getElementById("journeyMessage").innerHTML =
      "Leaving everything familiar behind.";

    showScene(2);

    flightTimer = setInterval(movePlane, 100);
  }
}

function movePlane() {
  flightProgress = flightProgress + 1;

  document.getElementById("plane").style.left = flightProgress + "%";

  document.getElementById("flightBar").style.width = flightProgress + "%";

  document.getElementById("flightProgress").innerHTML =
    flightProgress + "% of the way";

  if (flightProgress === 50) {
    document.getElementById("journeyMessage").innerHTML =
      "A familiar life behind you. An unfamiliar one ahead.";
  }

  if (flightProgress === 100) {
    clearInterval(flightTimer);

    showScene(3);
  }
}

let lahoreAPI =
  "https://api.open-meteo.com/v1/forecast?latitude=31.52&longitude=74.36&current=temperature_2m";

let torontoAPI =
  "https://api.open-meteo.com/v1/forecast?latitude=43.65&longitude=-79.38&current=temperature_2m";

async function getWeather() {
  document.getElementById("lahoreTemp").innerHTML = "Loading...";

  document.getElementById("torontoTemp").innerHTML = "Loading...";

  document.getElementById("weatherMessage").innerHTML =
    "Retrieving current temperatures...";

  try {
    let response = await fetch(lahoreAPI);

    if (!response.ok) {
      throw new Error("Lahore request failed");
    }

    let data = await response.json();

    let lahore = data.current.temperature_2m;

    document.getElementById("lahoreTemp").innerHTML = lahore + "°C";

    let response2 = await fetch(torontoAPI);

    if (!response2.ok) {
      throw new Error("Toronto request failed");
    }

    let data2 = await response2.json();

    let toronto = data2.current.temperature_2m;

    document.getElementById("torontoTemp").innerHTML = toronto + "°C";

    if (toronto < lahore) {
      document.getElementById("weatherMessage").innerHTML =
        "Toronto is colder than Lahore right now.";

      document.getElementById("torontoTemp").style.color = "#315b7a";
    } else if (toronto > lahore) {
      document.getElementById("weatherMessage").innerHTML =
        "Toronto is warmer than Lahore right now.";

      document.getElementById("torontoTemp").style.color = "#905b25";
    } else {
      document.getElementById("weatherMessage").innerHTML =
        "Both cities have the same temperature right now.";

      document.getElementById("torontoTemp").style.color = "#26343b";
    }
  } catch (error) {
    document.getElementById("lahoreTemp").innerHTML = "Unavailable";

    document.getElementById("torontoTemp").innerHTML = "Unavailable";

    document.getElementById("weatherMessage").innerHTML =
      "Weather is unavailable. You can still continue the experience.";

    console.error(error);
  }
}

function exploreLife(index) {
  document.getElementById("lifePhoto").src = lifePictures[index];

  document.getElementById("lifeMessage").innerHTML = life[index];

  if (explored[index] === false) {
    explored[index] = true;

    exploredCount = exploredCount + 1;

    document.getElementById("life" + index).style.backgroundColor = "#dce8ee";
  }

  document.getElementById("lifeCount").innerHTML =
    exploredCount + " / 3 explored";

  if (exploredCount === 3) {
    document.getElementById("openMemories").style.display = "inline-block";
  }
}

function openMemories() {
  if (exploredCount === 3) {
    let choices = document.getElementById("memoryChoices");

    choices.innerHTML = "";

    for (let i = 0; i < packed.length; i++) {
      let index = packed[i];

      let button = document.createElement("button");

      button.innerHTML = names[index];

      button.id = "recall" + index;

      button.addEventListener("click", function () {
        revealMemory(index);
      });

      choices.appendChild(button);
    }

    showScene(4);
  }
}

function revealMemory(index) {
  clearTimeout(memoryTimer);

  document.getElementById("memoryPhoto").src = pictures[index];

  document.getElementById("memoryMessage").innerHTML = memories[index];

  document.body.style.backgroundColor = "#f0dfc5";

  setSound("audio/pakistan.mp3");

  if (revisited[index] === false) {
    revisited[index] = true;

    revisitedCount = revisitedCount + 1;

    document.getElementById("recall" + index).style.backgroundColor = "#efd7af";
  }

  document.getElementById("memoryCount").innerHTML =
    revisitedCount + " / 3 memories revisited";

  if (revisitedCount === 3) {
    document.getElementById("finishMemories").style.display = "inline-block";
  }

  memoryTimer = setTimeout(returnToToronto, 5000);
}

function returnToToronto() {
  if (currentScene === 4) {
    document.getElementById("memoryPhoto").src = "images/canada.jpg";

    document.getElementById("memoryMessage").innerHTML =
      "Back in Toronto, but the memory remains with you.";

    document.body.style.backgroundColor = "#dce8ee";

    setSound("audio/canada.mp3");
  }
}

let canvas = document.getElementById("worldsCanvas");

let ctx = canvas.getContext("2d");

let leftX = 140;

let rightX = 460;

let merging = false;

function drawWorlds() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "rgb(193 135 69 / 75%)";

  ctx.beginPath();

  ctx.arc(leftX, 135, 100, 0, Math.PI * 2);

  ctx.fill();

  ctx.fillStyle = "rgb(68 126 168 / 75%)";

  ctx.beginPath();

  ctx.arc(rightX, 135, 100, 0, Math.PI * 2);

  ctx.fill();
}

function mergeWorlds() {
  if (merging === false) {
    merging = true;

    document.getElementById("mergeButton").style.display = "none";

    animateWorlds();
  }
}

function animateWorlds() {
  leftX = leftX + 2;

  rightX = rightX - 2;

  drawWorlds();

  if (leftX < 250) {
    requestAnimationFrame(animateWorlds);
  } else {
    document.getElementById("endingMessage").innerHTML =
      "Maybe home is not a place you leave behind. Maybe it is something you carry with you.";

    document.getElementById("restartButton").style.display = "inline-block";
  }
}

function restartStory() {
  clearInterval(flightTimer);

  clearTimeout(memoryTimer);

  packed = [];

  itemPacked = [false, false, false];

  explored = [false, false, false];

  revisited = [false, false, false];

  exploredCount = 0;

  revisitedCount = 0;

  leftX = 140;

  rightX = 460;

  merging = false;

  for (let i = 0; i < 3; i++) {
    document.getElementById("item" + i).style.display = "flex";

    document.getElementById("life" + i).style.backgroundColor = "#ffffff";
  }

  document.getElementById("packedCount").innerHTML = "0 / 3 memories packed";

  document.getElementById("packMessage").innerHTML =
    "Select a memory to put it in your suitcase.";

  document.getElementById("packBar").style.width = "0%";

  document.getElementById("closeSuitcase").style.display = "none";

  document.getElementById("lifeCount").innerHTML = "0 / 3 explored";

  document.getElementById("lifeMessage").innerHTML =
    "Select each part of your new life to discover it.";

  document.getElementById("lifePhoto").src = "images/canada.jpg";

  document.getElementById("openMemories").style.display = "none";

  document.getElementById("memoryCount").innerHTML = "0 / 3 memories revisited";

  document.getElementById("memoryMessage").innerHTML =
    "Your suitcase is waiting to be opened.";

  document.getElementById("memoryPhoto").src = "images/canada.jpg";

  document.getElementById("finishMemories").style.display = "none";

  document.getElementById("mergeButton").style.display = "inline-block";

  document.getElementById("restartButton").style.display = "none";

  document.getElementById("endingMessage").innerHTML =
    "Two places. One person.";

  showScene(1);
}
