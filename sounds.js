const gongPlayer = new Tone.Player(
  "https://tonejs.github.io/audio/berklee/eating_chips_1.mp3"
).toDestination();

const bubblePlayer = new Tone.Player(
  "https://tonejs.github.io/audio/berklee/water_bubbles3.mp3"
).toDestination();

// // Unlock audio context & play gong on page click
// document.addEventListener("click", async () => {
//   await Tone.start();
//   if (gongPlayer.loaded) {
//     gongPlayer.start();
//   }
// });

const fishtankBox = document.querySelector(".fishtank-div");
const bubblesImage = document.getElementById("bubbles");
const blueGlow = document.querySelector(".blue-glow"); // Matches your CSS class

if (fishtankBox && bubblesImage && blueGlow) {
  fishtankBox.addEventListener("mouseenter", () => {
    bubblesImage.classList.add("visible");
    bubblesImage.classList.remove("hidden");

    blueGlow.classList.add("visible");
    blueGlow.classList.remove("hidden");

    if (
      Tone.context.state === "running" &&
      bubblePlayer.loaded &&
      bubblePlayer.state !== "started"
    ) {
      bubblePlayer.start();
    }
  });

  fishtankBox.addEventListener("mouseleave", () => {
    bubblesImage.classList.add("hidden");
    bubblesImage.classList.remove("visible");

    blueGlow.classList.add("hidden");
    blueGlow.classList.remove("visible");

    bubblePlayer.stop();
  });
}

const uiSounds = new Tone.Players({
  urls: {
    click: "select_001.wav",
    click2: "select_002.wav",
    error: "drop_001.wav",
    toggle: "switch_002.wav"
  },
  baseUrl: "https://cdn.jsdelivr.net/gh/Calinou/kenney-interface-sounds@master/addons/kenney_interface_sounds/"
}).toDestination();

// Grab every element with a data-sound attribute
document.querySelectorAll("[data-sound]").forEach((el) => {
  el.addEventListener("click", async () => {
    await Tone.start();

    // Read the sound name from data-sound="..."
    const soundName = el.dataset.sound;

    if (uiSounds.loaded && uiSounds.has(soundName)) {
      uiSounds.player(soundName).start();
    }
  });
});