const contenido = document.getElementById('html')
const perro = document.getElementById('perro')
const gato = document.getElementById('gato')
const tamaño = document.getElementById('tamaño')
const blau = document.getElementById('blau')
const paleta = document.getElementById('paleta')
const ocultar = document.getElementById('ocultar')
const mostrar = document.getElementById('mostrar')
const recargar = document.getElementById('recargar')


let texto = document.querySelector('p')
let areaTexto = document.querySelector('.texto')

html.addEventListener('click', () => {
    texto.innerHTML = 'Text chachi pistachi amb JavaScrip'
})

perro.addEventListener('click', () => {
    let foto = document.querySelector('img')
    foto.src = 'https://www.aon.es/personales/seguro-perro-gato/wp-content/uploads/sites/2/2021/05/perro-labrador.jpg'
})

gato.addEventListener('click', () => {
    let foto = document.querySelector('img')
    foto.src = 'https://images.ctfassets.net/denf86kkcx7r/4IPlg4Qazd4sFRuCUHIJ1T/f6c71da7eec727babcd554d843a528b8/gatocomuneuropeo-97'
})

tamaño.addEventListener('click', () => {
    texto.style.fontSize = '1.5em';
})

blau.addEventListener('click', () => {
    areaTexto.style.background = 'blau';
})

paleta.addEventListener('click', () => {
    areaTexto.style.background = 'var(--blau)';
})

ocultar.addEventListener('click', () => {
    areaTexto.style.visibility = 'hidden'
})

mostrar.addEventListener('click', () => {
    areaTexto.style.visibility = 'visible'
})

recargar.addEventListener('click', () => {
    location.reload()
})