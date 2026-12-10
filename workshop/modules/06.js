// React on press, not release
const pad = document.querySelector("#pad");

pad.addEventListener("mousedown", (event) => {
    console.log(`mousedown, button ${event.button}`);
    // console.log("click"); // can also be placed here
});

pad.addEventListener("click", () => {
    console.log("click");
});

// Where is the mouse?
const spot = document.querySelector("#spot");

document.addEventListener("mousemove", (event) => {
    spot.textContent = `clientX: ${event.clientX}, clientY: ${event.clientY}`;
});

// Practice: make a dot follow the mouse
const dot = document.querySelector("#dot");

// listen for mousemove on document
// move the dot by setting dot.style.left and dot.style.top to the mouse position
document.addEventListener("mousemove", (event) => {
    dot.style.left = `${event.clientX}px`;
    dot.style.top = `${event.clientY}px`;
});

// Hover in, hover out - check html file : other way to write but only in html file