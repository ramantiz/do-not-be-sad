// Welcome screen logic
function enterSite() {
  const welcome = document.getElementById("welcome-screen");
  const main = document.getElementById("main-site");

  welcome.classList.add("fade-out");

  setTimeout(() => {
    welcome.style.display = "none"; // убираем из потока
    main.classList.remove("hidden");
    main.classList.add("fade-in");
  }, 600);
}

function notDiana() {
  const welcome = document.getElementById("welcome-screen");
  const notD = document.getElementById("not-diana");

  welcome.classList.add("fade-out");

  setTimeout(() => {
    welcome.style.display = "none";
    notD.classList.remove("hidden");
    notD.classList.add("fade-in");
  }, 600);
}

// Kitty logic
const kitties = [
  "https://www.shutterstock.com/image-photo/beautiful-wonderful-cute-kitten-wallpaper-600nw-2435308283.jpg",
  "https://miro.medium.com/v2/resize:fit:1080/0*A7MUqyCLvZDcHkfM.jpg",
  "https://t3.ftcdn.net/jpg/01/04/40/06/360_F_104400672_zCaPIFbYT1dXdzN85jso7NV8M6uwpKtf.jpg",
  "https://preview.redd.it/a-cute-kitty-is-adorable-v0-bgsi46c1390a1.jpg?width=640&crop=smart&auto=webp&s=bc6ce45eeac988ca3c981ed3806ed2b7d6f042b5",
  "https://i.etsystatic.com/37434135/r/il/80b0c7/4215982148/il_fullxfull.4215982148_bv2x.jpg",
  "https://i.guim.co.uk/img/media/43352be36da0eb156e8551d775a57fadba8ae6d7/0_0_1440_864/master/1440.jpg?width=1200&height=1200&quality=85&auto=format&fit=crop&s=1829611852af3ffc6460b4068e20bcbc",
  "https://www.hallmark.co.uk/cdn/shop/products/F3003043_hero.png?v=1682491666"
];

function purr() {
  const sound = document.getElementById("purr-sound");
  sound.currentTime = 0;
  sound.play();
}

function newKitty() {
  const img = document.getElementById("kitty-img");
  const random = Math.floor(Math.random() * kitties.length);
  img.src = kitties[random];
}

// Chat logic
function toggleChat() {
  const chat = document.getElementById("chat-popup");
  chat.style.display = (chat.style.display === "block") ? "none" : "block";
}

function sendMessage() {
  const input = document.getElementById("chatText");
  const text = input.value.trim();
  if (!text) return;

  const chatMessages = document.getElementById("chat-messages");

  const userMsg = document.createElement("div");
  userMsg.className = "chat-message user";
  userMsg.textContent = text;
  chatMessages.appendChild(userMsg);

  const catReplies = ["meow 😺", "mrrr 💜", "un que grrr 🐾"];
  const reply = document.createElement("div");
  reply.className = "chat-message cat";
  reply.textContent = catReplies[Math.floor(Math.random() * catReplies.length)];
  chatMessages.appendChild(reply);

  chatMessages.scrollTop = chatMessages.scrollHeight;
  input.value = "";
}

// Song logic
let isPlaying = false;
function toggleSong() {
  const song = document.getElementById("ramo-song");
  if (!isPlaying) {
    song.play();
    isPlaying = true;
  } else {
    song.pause();
    isPlaying = false;
  }
}
