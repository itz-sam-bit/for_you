const noBtn = document.getElementById('no-btn');
const yesBtn = document.getElementById('yes-btn');
const question = document.getElementById('question');
const pandaImg = document.getElementById('panda-img');

// The "No" button dodge logic
noBtn.addEventListener('mouseover', () => {
    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);
    
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
});

// The "Yes" button success logic
yesBtn.addEventListener('click', () => {
    question.innerHTML = "I knew it! ❤️";
    // Change image to a happy one
    pandaImg.src = "https://media.tenor.com/lqm9XsdxZUwAAAAC/mochi-peach.gif";  noBtn.style.display = 'none';
});