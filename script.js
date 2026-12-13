const music = document.getElementById('music');

function start() {
    music.play().catch(() => {});
}

start();
document.addEventListener('click', start);
document.addEventListener('keydown', start);