
var allBtn = document.querySelectorAll('.elem button');

allBtn.forEach(function(btn) {
    btn.addEventListener('click', function() {
        if (btn.innerHTML === 'Add Friend') {
            btn.innerHTML = 'Remove Friend';
        }
        else {
            btn.innerHTML = 'Add Friend';
        }
    });
});
