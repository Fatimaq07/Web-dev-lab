
var users = [
    {
        fullname: "Rahul Sharma",
        profession: "Frontend Developer",
        image: "https://randomuser.me/api/portraits/men/32.jpg",
        contactNo: "9876543210",
        description: "Passionate frontend developer who loves building interactive and responsive websites."
    },
    {
        fullname: "Priya Verma",
        profession: "UI/UX Designer",
        image: "https://randomuser.me/api/portraits/women/44.jpg",
        contactNo: "9876543211",
        description: "Creative designer focused on beautiful and user-friendly digital experiences."
    },
    {
        fullname: "Aman Gupta",
        profession: "Backend Developer",
        image: "https://randomuser.me/api/portraits/men/46.jpg",
        contactNo: "9876543212",
        description: "Backend developer interested in APIs, databases and scalable applications."
    },
    {
        fullname: "Sneha Patel",
        profession: "Data Analyst",
        image: "https://randomuser.me/api/portraits/women/68.jpg",
        contactNo: "9876543213",
        description: "Data enthusiast who enjoys analyzing information and finding meaningful insights."
    },
    {
        fullname: "Arjun Mehta",
        profession: "AI Engineer",
        image: "https://randomuser.me/api/portraits/men/75.jpg",
        contactNo: "9876543214",
        description: "AI enthusiast exploring machine learning, automation and intelligent applications."
    }
];

var sum = '';

users.forEach(function(elem) {
    sum += `<div class="card">
        <img src="${elem.image}" alt="${elem.fullname}">
        <h3>${elem.fullname}</h3>
        <h4>${elem.profession}</h4>
        <p>${elem.description}</p>
        <p>${elem.contactNo}</p>
    </div>`;
});

var main = document.querySelector('main');

main.innerHTML = sum;
