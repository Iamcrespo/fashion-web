var navToggle = document.getElementById("navToggle");

var navmenu = document.querySelector (".nav-menu");

var navIcon = document.querySelectorAll(".navIcon");

navToggle.onclick = function() {
    navmenu.classList.toggle('open');
    navIcon.forEach(icon =>{
        icon.classList.toggle('hidden');
    })
};


//method Two
var btn = document.getElementById('button');
var close = document.querySelector('.close');
var loginclose = document.getElementById('close')
var loginbtn = document.getElementById('loginbutton');


btn.onclick = function (){
    document.querySelector('.bg-modal').classList.add('show');
};


close.onclick = function (){
    document.querySelector('.bg-modal').classList.remove('show');
};

loginbtn.onclick = function (){
    document.querySelector('.bg-modal').classList.remove('show');
    document.querySelector('.log-modal').classList.add('show');
};

loginclose.onclick = function (){
    document.querySelector('.log-modal').classList.remove('show');
};


// btn.onclick = function (){
//     document.querySelector('.bg-modal').style.display = 'flex';
// };


// close.onclick = function (){
//     document.querySelector('.bg-modal').style.display = 'none';
// };

