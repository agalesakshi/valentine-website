// Loading message change
setTimeout(() => {
    document.getElementById("title").innerText =
    "Congratulations 🎉 You have been selected as My Valentine ❤️";
}, 2000);


// Start button
function startLove() {
    document.getElementById("startPage").classList.add("hidden");
    document.getElementById("questionPage").classList.remove("hidden");
}


// Moving NO button 😭
function moveNo() {
    let btn = document.getElementById("noBtn");

    let x = Math.random() * 300;
    let y = Math.random() * 300;

    btn.style.position = "absolute";
    btn.style.left = x + "px";
    btn.style.top = y + "px";
}


// YES clicked → Show Memories
function yesClicked() {
    document.getElementById("questionPage").classList.add("hidden");
    document.getElementById("memoriesPage").classList.remove("hidden");
}


// Continue → Show Photo Page
function showFinal() {
    document.getElementById("memoriesPage").classList.add("hidden");
    document.getElementById("photoPage").classList.remove("hidden");
}


// Final Surprise → Show Ending
function showEnd() {
    document.getElementById("photoPage").classList.add("hidden");
    document.getElementById("finalPage").classList.remove("hidden");
}
