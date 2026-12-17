
var btn = document.querySelector('button');
var main = document.querySelector('main');

var quotes = [
    "Small steps, repeated daily, create extraordinary results.",
    "Dream big, start small, act now.",
    "Consistency is the key to success.",
    "Great things take time.",
    "Never stop learning.",
    "Your only limit is your mind."
];

btn.addEventListener('click', function () {

    // Create h1 element
    var h1 = document.createElement('h1');

    // Generate random quote
    var randomIndex = Math.floor(Math.random() * quotes.length);

    h1.innerHTML = quotes[randomIndex];

    // Random position
    var x = Math.random() * 70;
    var y = Math.random() * 70;

    // Random colors
    var c1 = Math.floor(Math.random() * 256);
    var c2 = Math.floor(Math.random() * 256);
    var c3 = Math.floor(Math.random() * 256);

    // Random rotation and scale
    var rotation = Math.floor(Math.random() * 160);
    var scale = Math.random() * 1.5 + 0.25;

    // Styling
    h1.style.position = "absolute";
    h1.style.left = x + '%';
    h1.style.top = y + '%';
    h1.style.color = `rgb(${c1}, ${c2}, ${c3})`;
    h1.style.rotate = rotation + 'deg';
    h1.style.scale = scale;

    // Append to main
    main.appendChild(h1);

});
