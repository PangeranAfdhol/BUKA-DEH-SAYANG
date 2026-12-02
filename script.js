// Elements
const envelope = document.getElementById("envelope-container");
const letter = document.getElementById("letter-container");
const noBtn = document.querySelector(".no-btn");
const yesBtn = document.querySelector(".btn[alt='Yes']");

const title = document.getElementById("letter-title");
const catImg = document.getElementById("letter-cat");
const buttons = document.getElementById("letter-buttons");
const finalText = document.getElementById("final-text");

// Array of random images/GIFs to show when hovering NO
const randomImages = [
    "cry.gif",
    "yaseen1.gif",
    "peach-and-goma-goma.gif",
    "chorando-coelho.gif",
    "kawaii-budding-pop.gif",
    "cat-sad.gif",
];

// Click Envelope
envelope.addEventListener("click", () => {
    envelope.style.display = "none";
    letter.style.display = "flex";

    setTimeout(() => {
        document.querySelector(".letter-window").classList.add("open");
    }, 50);
});

// Function to create random floating images
function createRandomImage() {
    const img = document.createElement("img");
    
    // Pick random image from array
    const randomIndex = Math.floor(Math.random() * randomImages.length);
    img.src = randomImages[randomIndex];
    
    // Style the image
    img.style.position = "fixed";
    img.style.width = "80px";
    img.style.height = "80px";
    img.style.objectFit = "cover";
    img.style.borderRadius = "8px";
    img.style.pointerEvents = "none";
    img.style.zIndex = "999";
    img.style.opacity = "0";
    img.style.transition = "opacity 0.3s ease";
    
    // Random position on screen
    const x = Math.random() * (window.innerWidth - 100);
    const y = Math.random() * (window.innerHeight - 100);
    img.style.left = x + "px";
    img.style.top = y + "px";
    
    // Add to body
    document.body.appendChild(img);
    
    // Fade in
    setTimeout(() => {
        img.style.opacity = "1";
    }, 10);
    
    // Remove after 2 seconds
    setTimeout(() => {
        img.style.opacity = "0";
        setTimeout(() => {
            img.remove();
        }, 300);
    }, 2000);
}

// Logic to move the NO btn and show random images
let hoverInterval;

noBtn.addEventListener("mouseover", () => {
    // Move the button
    const min = 200;
    const max = 200;

    const distance = Math.random() * (max - min) + min;
    const angle = Math.random() * Math.PI * 2;

    const moveX = Math.cos(angle) * distance;
    const moveY = Math.sin(angle) * distance;

    noBtn.style.transition = "transform 0.3s ease";
    noBtn.style.transform = `translate(${moveX}px, ${moveY}px)`;
    
    // Create one image immediately
    createRandomImage();
    
    // Continue creating images while hovering
    hoverInterval = setInterval(() => {
        createRandomImage();
    }, 400);
});

noBtn.addEventListener("mouseout", () => {
    // Stop creating images when not hovering
    clearInterval(hoverInterval);
});

// YES is clicked
yesBtn.addEventListener("click", () => {
    title.textContent = "YEEYYYY!";
    catImg.src = "cat_dance.gif";
    document.querySelector(".letter-window").classList.add("final");
    buttons.style.display = "none";
    finalText.style.display = "block";
    
    // Play celebration music
    const music = document.getElementById("celebration-music");
    music.volume = 0.5;
    
    let playCount = 0;
    const maxPlays = 10; // Loop 10 times
    const playDuration = 13000; // Play 13 seconds each time (adjust this number)
    
    function playShortVersion() {
        music.currentTime = 0; // Start from beginning
        music.play();
        
        // Stop after playDuration
        setTimeout(() => {
            music.pause();
            playCount++;
            
            // If haven't reached max plays, play again
            if (playCount < maxPlays) {
                playShortVersion();
            }
        }, playDuration);
    }
    
    // Start playing
    playShortVersion();
});