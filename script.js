const correctName = "Sandi";
const goBtn = document.getElementById('goBtn');
const nameInput = document.getElementById('nameInput');
const messageBox = document.getElementById('messageBox');
const sorryBox = document.getElementById('sorryBox');
const greet = document.getElementById('greet');
const loveMessage = document.getElementById('loveMessage');
const music = document.getElementById('music');

goBtn.addEventListener('click', function(){
    const entered = nameInput.value.trim();
    if(entered === correctName){
        greet.textContent = `Hello ${entered}💖,`;  //show message
        messageBox.classList.remove('hidden');
        sorryBox.classList.add('hidden');
        music.play();

    }
    else{
        //wrong name
        messageBox.classList.add('hidden');
        sorryBox.classList.remove('hidden');
    }
});