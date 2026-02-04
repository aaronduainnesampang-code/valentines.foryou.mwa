const noBtn = document.querySelector(".no");
const yesBtn = document.querySelector(".yes");
const details = document.querySelector(".date-details");

// NO BUTTON MOVES WHEN CLICKED 😈
noBtn.addEventListener("click", () => {
    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);

    noBtn.style.position = "fixed";
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
});

// YES BUTTON 💖
yesBtn.addEventListener("click", () => {
    details.style.display = "block";   // show date & location
    noBtn.style.display = "none";      // 🔥 HIDE NO BUTTON
    yesBtn.innerText = "💞 See you!";
    yesBtn.style.transform = "scale(1.2)";
});
