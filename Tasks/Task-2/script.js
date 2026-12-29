
const piano = document.getElementById("piano");

// Audio setup
let audioContext;

function playSound(frequency) {
    if (!audioContext) {
        audioContext = new (
            window.AudioContext || window.webkitAudioContext
        )();
    }

    if (audioContext.state === "suspended") {
        audioContext.resume();
    }

    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.type = "sine";
    oscillator.frequency.value = frequency;

    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(
        0.001,
        audioContext.currentTime + 1
    );

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.start();
    oscillator.stop(audioContext.currentTime + 1);
}

// Piano notes
const whiteNotes = [
    "C", "D", "E", "F", "G", "A", "B",
    "C", "D", "E", "F", "G", "A", "B"
];

const blackNotes = [
    { name: "C# / Db", after: 0 },
    { name: "D# / Eb", after: 1 },
    { name: "F# / Gb", after: 3 },
    { name: "G# / Ab", after: 4 },
    { name: "A# / Bb", after: 5 },

    { name: "C# / Db", after: 7 },
    { name: "D# / Eb", after: 8 },
    { name: "F# / Gb", after: 10 },
    { name: "G# / Ab", after: 11 },
    { name: "A# / Bb", after: 12 }
];

// Frequency calculation
function getFrequency(midiNote) {
    return 440 * Math.pow(2, (midiNote - 69) / 12);
}

// Keyboard mapping
const whiteKeys = [
    "a", "s", "d", "f", "g", "h", "j",
    "k", "l", ";", "'", "z", "x", "c"
];

const blackKeys = [
    "w", "e", "t", "y", "u",
    "o", "p", "[", "]", "\\"
];

// Generate white keys
whiteNotes.forEach((note, index) => {

    const key = document.createElement("div");

    key.classList.add("white-key");
    key.textContent = note;

    const midiNote = 48 + index;

    key.dataset.frequency = getFrequency(midiNote);
    key.dataset.keyboard = whiteKeys[index];

    piano.appendChild(key);

    key.addEventListener("click", () => {
        playSound(Number(key.dataset.frequency));
        activateKey(key);
    });
});

// Generate black keys
blackNotes.forEach((note, index) => {

    const key = document.createElement("div");

    key.classList.add("black-key");
    key.textContent = note.name.replace(" / ", "\n");

    const midiNote = 49 + note.after + Math.floor(note.after / 7) * 5;

    key.dataset.frequency = getFrequency(midiNote);
    key.dataset.keyboard = blackKeys[index];

    // Position between white keys
    key.style.left = `${note.after * 62 + 44}px`;

    piano.appendChild(key);

    key.addEventListener("click", () => {
        playSound(Number(key.dataset.frequency));
        activateKey(key);
    });
});

// Highlight pressed key
function activateKey(key) {
    key.classList.add("active");

    setTimeout(() => {
        key.classList.remove("active");
    }, 150);
}

// Computer keyboard support
document.addEventListener("keydown", (event) => {

    if (event.repeat) return;

    const pressedKey = event.key.toLowerCase();

    const key = document.querySelector(
        `[data-keyboard="${CSS.escape(pressedKey)}"]`
    );

    if (key) {
        playSound(Number(key.dataset.frequency));
        activateKey(key);
    }
});
