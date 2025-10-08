const colors=["#fca5a5","#86efac","#93c5fd","#f9a8d4","#fde68a","#a5b4fc","#6ee7b7","#fcd34d"];
const fonts=["'Courier New'", "'Georgia'", "'Comic Sans MS'", "'Verdana'", "'Trebuchet MS'", "'Garamond'"];

const moods=[
    { name: "Calm Ocean", color: "#93c5fd", font: "'Georgia'", emoji: "🌊" },
    { name: "Sunny Joy", color: "#fde68a", font: "'Verdana'", emoji: "☀️" },
    { name: "Fresh Mint", color: "#6ee7b7", font: "'Trebuchet MS'", emoji: "🌿" },
    { name: "Romantic Rose", color: "#f9a8d4", font: "'Garamond'", emoji: "🌹" },
    { name: "Lavender Dream", color: "#a5b4fc", font: "'Comic Sans MS'", emoji: "💜" },
    { name: "Cozy Ember", color: "#fcd34d", font: "'Georgia'", emoji: "🔥" }
];

function changeclr(){
    const randomIndex = Math.floor(Math.random() * colors.length);
    // Override gradient by setting the full background shorthand to a solid color
    document.body.style.background = colors[randomIndex];
}

function changefont(){
    const randomIndex = Math.floor(Math.random() * fonts.length);
    document.body.style.fontFamily = fonts[randomIndex];
}

function changeMood(){
    const randomIndex = Math.floor(Math.random() * moods.length);
    const mood = moods[randomIndex];
    document.body.style.background = mood.color;
    document.body.style.fontFamily = mood.font;
    const titleEl = document.getElementById('mood-title');
    if(titleEl){
        titleEl.textContent = `${mood.emoji} ${mood.name}`;
    }
}