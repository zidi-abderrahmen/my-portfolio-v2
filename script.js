/* Custom cursor logic */
const cur     = document.getElementById('cur');
const curRing = document.getElementById('cur-ring');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    cur.style.cssText = `left:${mx-4}px;top:${my-4}px`;
});

(function tick() {
    rx += (mx - rx) * .11;
    ry += (my - ry) * .11;
    curRing.style.left = rx - 16 + 'px';
    curRing.style.top  = ry - 16 + 'px';
    requestAnimationFrame(tick);
})();