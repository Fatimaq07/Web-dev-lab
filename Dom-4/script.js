var user = 'Fatima'
var btn = document.querySelector('button')
var h1 = document.querySelector('h1')
var h2 = document.querySelector('h2')

btn.addEventListener('click',function(){
    
    setTimeout(function(){
    h1.innerHTML = 'Hey i have seen you somewhere'
    },2000)  

    setInterval(function(){
        h2.innerHTML = 'I am based in pune'
    },1000)

})

// setTimeout - delay
// setInterval - controlled loop