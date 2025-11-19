let img = document.querySelector('.card img');
let lovearea = document.querySelector('.card div');
let mainLove = document.querySelector('.card #mainLove');

img.addEventListener('dblclick',()=>{
    let n = Math.floor(Math.random()*10);
    let arr = [];
    for(let i = 0; i<n; i++){
        let love = document.createElement('i');
        love.classList.add('ri-heart-3-fill');
        
        arr.push(love);
    }
    arr.forEach(val => {
        let x = Math.floor(Math.random()*80);
        let y = Math.floor(Math.random()*80);
        lovearea.appendChild(val);
        val.style.position = 'absolute';
        val.style.top = x+'%';
        val.style.left = y+'%';
        val.style.fontSize = '2rem';
        val.style.opacity = '0';
        val.style.transform = 'translate(0%,0%) scale(0) rotate(-60deg)';
        val.style.backgroundImage = 'url(https://preview.colorkit.co/gradient/f9ce34-ee2a7b-6228d7.png?scale=0.25&static=true)';
        val.style.backgroundSize = 'cover';
        val.style.backgroundClip = 'text';
        val.style.color = 'transparent';
        val.style.transition = 'all cubic-bezier(.86,.97,.33,1.83) 0.4s';
    });

    setTimeout(() => {
        arr.forEach(val => {
            val.style.opacity = 1;
            val.style.transform = 'translate(0%,0%) scale(1) rotate(0deg)';
        });
        mainLove.style.opacity = 1;
        mainLove.style.transform = 'translate(-50%,-50%) scale(1) rotate(0deg)';
    }, 200);
    setTimeout(() => {
        arr.forEach(val => {
            val.style.transform = 'translate(-50%,-1000%) scale(1) rotate(-60deg)';
        });
        mainLove.style.transform = 'translate(-50%,-1000%) scale(1) rotate(-60deg)';
    }, 1000);

    setTimeout(() => {
        arr.forEach(val => {
            val.style.opacity = 0;
        });
        mainLove.style.opacity = 0;
    }, 1100);

    setTimeout(() => {
        arr.forEach(val => {
            val.style.transform = 'translate(-0%,-0%) scale(0) rotate(-60deg)';
        });
        mainLove.style.transform = 'translate(-50%,-50%) scale(0) rotate(-60deg)';
    }, 1400);
})