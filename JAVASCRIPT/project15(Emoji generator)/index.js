let emoji = document.getElementById('emoji');
let des = document.getElementById('des');
let result;

async function fetchEmoji() {
    let res = await fetch('https://emoji-api.com/emojis?access_key=9c7371a64001b1fe2e0dee2314654ef48704cd01');
    result = await res.json();
}

fetchEmoji();

emoji.addEventListener('click', () => {
    let randNum = Math.floor(Math.random() * result.length);
    let description = result[randNum].unicodeName.split('.');
    let des2 = description[1].substring(2, description[1].length);

    // trigger pop-spin animation
    emoji.classList.remove('spin');
    void emoji.offsetWidth; // reflow to restart animation
    emoji.classList.add('spin');

    emoji.innerHTML = result[randNum].character;
    des.innerHTML = des2;
});