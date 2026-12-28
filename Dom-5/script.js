
var img = document.querySelector('.card img');
var love = document.querySelector('#love');

img.addEventListener('dblclick', function () {

    love.style.opacity = 1;
    love.style.transform = 'translate(-50%, -50%) scale(1) rotate(0deg)';

    setTimeout(function () {
        love.style.opacity = 0;
        love.style.transform = 'translate(-50%, -50%) scale(0) rotate(-90deg)';
    }, 1000);

});
