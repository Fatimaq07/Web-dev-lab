var inc = document.querySelector('#inc')
var desc = document.querySelector('#desc')
var h1= document.querySelector('h1')
var a = 0
inc.addEventListener('click',function(){
    a++
    h1.innerHTML = a
})
desc.addEventListener('click',function(){
    a--
    h1.innerHTML = a
})