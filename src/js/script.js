const scoreEl = document.getElementById('score');
const bgMusic = document.getElementById('bgMusic');
const coinSound = document.getElementById('coinSound');


let score = 0;
let lastClick = 0;


function updateScore(){
scoreEl.textContent = score;
}


// Попытка автопроигрывания — если браузер запрещает, воспроизведение начнётся при первом клике
function tryPlayMusic(){
const p = bgMusic.play();
if (p !== undefined) {
p.catch(() => {
// autoplay blocked — будем включать при первом клике
document.addEventListener('click', function one(){ bgMusic.play().catch(()=>{}); document.removeEventListener('click', one); }, {once:true});
});
}
}


// Перезапуск GIF — трюк: сброс src с добавлением query param
function replayGif(el){
const src = el.getAttribute('src');
el.setAttribute('src', src.split('?')[0] + '?t=' + Date.now());
}


function showCoindrop(){
coindrop.classList.add('show');
replayGif(coindrop);
// спрячем через 700ms
setTimeout(()=> coindrop.classList.remove('show'), 700);
}


coinBtn.addEventListener('click', async (e) => {
const now = Date.now();
// маленькая анти-дребезг защита
if (now - lastClick < 80) return;
lastClick = now;


// звук клика — играем (попытка, с catch для блокировок)
coinSound.currentTime = 0;
coinSound.play().catch(()=>{});


// обновляем счёт
score += 1;
updateScore();


// триггер падения монет и перезапуск анимации монетки
showCoindrop();
replayGif(coinGif);


// если музыка не играет — стартуем на первом клике
if (bgMusic.paused){
bgMusic.play().catch(()=>{});
}
});


// Инициализация
tryPlayMusic();
updateScore();


// На старте — проиграть падение монет один раз (по желанию)
window.addEventListener('load', ()=>{
// однократное воспроизведение coindrop при старте
setTimeout(()=>{
showCoindrop();
}, 400);
});