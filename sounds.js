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
    cabbage: "select_001.wav",
    toggle: "switch_002.wav" 
  },
  baseUrl: "https://cdn.jsdelivr.net/gh/Calinou/kenney-interface-sounds@master/addons/kenney_interface_sounds/"
}).toDestination();

// 1. Click sounds for buttons/links with data-sound="..."
document.querySelectorAll(".ui-sounds[data-sound]").forEach((el) => {
  el.addEventListener("click", async () => {
    await Tone.start();

    const soundName = el.dataset.sound;

    if (uiSounds.loaded && uiSounds.has(soundName)) { 
      uiSounds.player(soundName).start();
    }
  });
});


// 2. Scroll sound for .img-gallery ul (with scroll-disabled checks)
document.querySelectorAll(".img-gallery ul").forEach((scroller) => {
  let isScrolling = false;

  scroller.addEventListener("scroll", async () => {
    const style = window.getComputedStyle(scroller);
    if (style.overflowX === "hidden" || style.overflowX === "clip") return;
    if (scroller.scrollWidth <= scroller.clientWidth) return;

    if (isScrolling) return;
    isScrolling = true;

    await Tone.start();

    // Reference the key name ("toggle"), not the full URL
    const soundName = "toggle";

    if (uiSounds.loaded && uiSounds.has(soundName)) {
      uiSounds.player(soundName).start();
    }

    setTimeout(() => {
      isScrolling = false;
    }, 250);
  });
});

// // Grab every element with a data-sound attribute
// document.querySelectorAll("[data-sound]").forEach((el) => {
//   el.addEventListener("click", async () => {
//     await Tone.start();

//     // Read the sound name from data-sound="..."
//     const soundName = el.dataset.sound;

//     if (uiSounds.loaded && uiSounds.has(soundName)) {
//       uiSounds.player(soundName).start();
//     }
//   });
// });



