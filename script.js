const TemaSalvo = localStorage.getItem('TemaSalvo')
let tema = 'Escuro'
if(TemaSalvo) {
    tema = String(TemaSalvo)}
const fundo = document.getElementsByTagName('body')[0]
const button = document.getElementsByClassName('theme-btn')[0]
const hero = document.getElementsByClassName('hero')[0]
const sobremim = document.getElementsByClassName('hero-badge')
const nome = document.getElementsByTagName('h1')
const contato = document.getElementsByTagName('h2')
function TrocaTema() {
    if(tema === 'Claro') {
    fundo.style.backgroundColor = 'white'
    hero.style.background = "linear-gradient(135deg,#ffffff,#818181)"
    for (const c of sobremim) {
        c.style.background = "black";
    }
    for (const c of nome) {
        c.style.color = "black";
    }
    for (const c of contato) {
        c.style.color = "black";
    }
    } else if(tema === 'Escuro') {
    fundo.style.backgroundColor = 'rgb(10, 10, 10)'
    hero.style.background = "linear-gradient(135deg,#686868,#282828)"
    for (const c of sobremim) {
        c.style.background = 'white'
    }
    for (const c of nome) {
        c.style.color = "white";
    }
    for (const c of contato) {
        c.style.color = "white";
    }
}}
button.addEventListener('click', function() {
   if(tema === 'Claro') {
    localStorage.setItem('TemaSalvo', 'Escuro')
    tema = String('Escuro')
    TrocaTema(tema = 'Escuro')
   } else {
    localStorage.setItem('TemaSalvo', 'Claro')
    tema = String('Claro')
    TrocaTema(tema = 'Claro')
   }
})