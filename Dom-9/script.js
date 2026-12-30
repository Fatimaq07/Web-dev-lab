
const reels = [
    {
        username: "sh_dev",
        likeCount: 12500,
        isLiked: false,
        commentCount: 340,
        caption: "Building something amazing with JavaScript ✨",
        video: "../reels/1.mp4",
        userProfile: "https://i.pravatar.cc/150?img=1",
        sharecount: 120,
        isFollowed: false
    },
    {
        username: "codewithalex",
        likeCount: 8900,
        isLiked: true,
        commentCount: 210,
        caption: "Coding is my superpower 💻",
        video: "../reels/2.mp4",
        userProfile: "https://i.pravatar.cc/150?img=2",
        sharecount: 85,
        isFollowed: true
    },
    {
        username: "travel_diaries",
        likeCount: 25000,
        isLiked: false,
        commentCount: 560,
        caption: "Exploring new places 🌍",
        video: "../reels/3.mp4",
        userProfile: "https://i.pravatar.cc/150?img=3",
        sharecount: 450,
        isFollowed: false
    },
    {
        username: "foodie_world",
        likeCount: 15600,
        isLiked: true,
        commentCount: 420,
        caption: "Good food, good mood 🍕",
        video: "../reels/4.mp4",
        userProfile: "https://i.pravatar.cc/150?img=4",
        sharecount: 230,
        isFollowed: true
    },
    {
        username: "fitness_freak",
        likeCount: 32000,
        isLiked: false,
        commentCount: 780,
        caption: "Consistency is the key to success 💪",
        video: "../reels/5.mp4",
        userProfile: "https://i.pravatar.cc/150?img=5",
        sharecount: 650,
        isFollowed: false
    }
];


// SELECT REEL CONTAINER

const allReels = document.querySelector(".all-reels");


// FORMAT LARGE NUMBERS

function formatCount(count) {

    if (count >= 1000000) {
        return (count / 1000000).toFixed(1) + "M";
    }

    if (count >= 1000) {
        return (count / 1000).toFixed(1) + "K";
    }

    return count;
}


// GENERATE REELS

let sum = "";

reels.forEach(function (elem, index) {

    sum += `
        <div class="reel" data-index="${index}">

            <video
                src="${elem.video}"
                muted
                loop
                playsinline
                controls
                preload="metadata">
            </video>

            <div class="bottom">

                <div class="user">

                    <img src="${elem.userProfile}" alt="${elem.username}">

                    <h4>${elem.username}</h4>

                    <button class="follow-btn">
                        ${elem.isFollowed ? "Following" : "Follow"}
                    </button>

                </div>

                <h3>${elem.caption}</h3>

            </div>

            <div class="right">

                <div class="like">

                    <button class="icon like-icon ${elem.isLiked ? "liked" : ""}"
                        aria-label="Like reel">

                        <i class="${elem.isLiked ? "ri-heart-fill" : "ri-heart-line"}"></i>

                    </button>

                    <h6>${formatCount(elem.likeCount)}</h6>

                </div>

                <div class="comment">

                    <button class="icon comment-icon" aria-label="Comments">
                        <i class="ri-chat-1-line"></i>
                    </button>

                    <h6>${formatCount(elem.commentCount)}</h6>

                </div>

                <div class="share">

                    <button class="icon share-icon" aria-label="Share reel">
                        <i class="ri-send-plane-fill"></i>
                    </button>

                    <h6>${formatCount(elem.sharecount)}</h6>

                </div>

                <div class="menu">

                    <button class="icon menu-icon" aria-label="More options">
                        <i class="ri-more-2-fill"></i>
                    </button>

                </div>

            </div>

        </div>
    `;

});

allReels.innerHTML = sum;


// VIDEO DEBUGGING

const videos = document.querySelectorAll(".reel video");

videos.forEach(function (video) {

    video.addEventListener("loadeddata", function () {
        console.log("Video loaded successfully:", video.currentSrc);
    });

    video.addEventListener("error", function () {
        console.error("Video loading failed:", video.currentSrc);
        console.error("Video error:", video.error);
    });

});


// LIKE BUTTON FUNCTIONALITY

const allLikeButtons = document.querySelectorAll(".like-icon");

allLikeButtons.forEach(function (button, index) {

    button.addEventListener("click", function () {

        const reel = reels[index];

        reel.isLiked = !reel.isLiked;

        if (reel.isLiked) {
            reel.likeCount++;
        } else {
            reel.likeCount--;
        }

        button.classList.toggle("liked", reel.isLiked);

        button.innerHTML = reel.isLiked
            ? '<i class="ri-heart-fill"></i>'
            : '<i class="ri-heart-line"></i>';

        button.nextElementSibling.textContent =
            formatCount(reel.likeCount);

    });

});


// DOUBLE CLICK TO LIKE

videos.forEach(function (video, index) {

    video.addEventListener("dblclick", function () {

        const reel = reels[index];

        if (!reel.isLiked) {

            reel.isLiked = true;
            reel.likeCount++;

            const button =
                video.parentElement.querySelector(".like-icon");

            button.classList.add("liked");

            button.innerHTML = '<i class="ri-heart-fill"></i>';

            button.nextElementSibling.textContent =
                formatCount(reel.likeCount);

        }

    });

});


// FOLLOW BUTTON FUNCTIONALITY

document.querySelectorAll(".follow-btn").forEach(function (button, index) {

    button.addEventListener("click", function () {

        const reel = reels[index];

        reel.isFollowed = !reel.isFollowed;

        button.textContent = reel.isFollowed
            ? "Following"
            : "Follow";

    });

});


// SHARE BUTTON FUNCTIONALITY

document.querySelectorAll(".share-icon").forEach(function (button, index) {

    button.addEventListener("click", async function () {

        const reel = reels[index];

        const shareData = {
            title: reel.username,
            text: reel.caption,
            url: window.location.href
        };

        try {

            if (navigator.share) {

                await navigator.share(shareData);

            } else if (navigator.clipboard) {

                await navigator.clipboard.writeText(shareData.url);

                alert("Link copied!");

            } else {

                alert("Sharing is not supported in this browser.");

            }

        } catch (error) {

            if (error.name !== "AbortError") {
                console.error("Sharing failed:", error);
            }

        }

    });

});


// PLAY ONLY THE VISIBLE REEL

const observer = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        const video = entry.target;

        if (entry.isIntersecting && entry.intersectionRatio >= 0.75) {

            videos.forEach(function (otherVideo) {

                if (otherVideo !== video) {
                    otherVideo.pause();
                }

            });

            video.play().catch(function (error) {

                console.error("Playback failed:", error);

            });

        } else {

            video.pause();

        }

    });

}, {

    root: allReels,
    threshold: [0, 0.75, 1]

});

videos.forEach(function (video) {
    observer.observe(video);
});
