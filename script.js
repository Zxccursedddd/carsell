let burger = document.querySelector('.burger');
let menu = document.querySelector('.menu');
let body = document.querySelector('body');
let li = document.querySelectorAll('li');
burger.addEventListener('click', run);
console.log(li)

function run() {
    burger.classList.toggle('active')
    menu.classList.toggle('show')
}
let logo = document.querySelector('.logo')
logo.addEventListener('click', dark)

let cond = false;

function dark() {
    if (cond == false) { 
        body.style.backgroundColor = '#242323';
        for(let i = 0; i < li.length; i++){
            li[i].style.color = 'white';
        }
    cond = true
}
    else {
        body.style.backgroundColor = 'white';
         for(let i = 0; i < li.length; i++){
            li[i].style.color = 'black';
        }
    cond = false
    }
}