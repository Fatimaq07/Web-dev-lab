var main = document.querySelector('#main')
var cursor = document.querySelector('#cursor')

main.addEventListener('mousemove', function(dets) {
    var rect = main.getBoundingClientRect()

    cursor.style.left = (dets.clientX - rect.left) + 'px'
    cursor.style.top = (dets.clientY - rect.top) + 'px'
})