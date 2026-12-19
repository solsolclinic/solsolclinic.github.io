const menuButton = document.getElementById('mobileMenuButton');
const mobileMenu = document.getElementById('mobileMenu');

function setMenu(open) {
    mobileMenu.classList.toggle('open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
}

menuButton.addEventListener('click', () => setMenu(!mobileMenu.classList.contains('open')));
document.addEventListener('click', event => {
    if (!menuButton.contains(event.target)) setMenu(false);
});
document.addEventListener('focusin', event => {
    if (!event.target.closest('.navigation')) setMenu(false);
});
document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && mobileMenu.classList.contains('open')) {
        setMenu(false);
        menuButton.focus();
    }
});
window.matchMedia('(min-width: 1021px)').addEventListener?.('change', () => setMenu(false));

// Close the flyout as soon as the visitor follows a section link.
document.querySelectorAll('.desktop-nav > div').forEach(group => {
    const reset = () => group.classList.remove('dismissed');
    group.addEventListener('pointerenter', reset);
    group.addEventListener('focusin', reset);
    group.addEventListener('click', event => {
        if (event.target.closest('a')) group.classList.add('dismissed');
    });
    group.addEventListener('keydown', event => {
        if (event.key !== 'Escape') return;
        group.querySelector('a').focus();
        group.classList.add('dismissed');
    });
});

/* BROADCAST SLIDER */
const broadcastSlider =
    document.getElementById("broadcastSlider");
const broadcastPrev =
    document.getElementById("broadcastPrev");
const broadcastNext =
    document.getElementById("broadcastNext");
function getBroadcastDistance() {
    const firstCard =
        broadcastSlider.querySelector(
            ".broadcast-card"
        );
    if (!firstCard) {
        return 300;
    }
    const style =
        window.getComputedStyle(
            broadcastSlider
        );
    const gap =
        parseFloat(style.gap)
        || 18;
    return (
        firstCard
            .getBoundingClientRect()
            .width
        +
        gap
    );
}
function getBroadcastMaxScroll() {
    return (
        broadcastSlider.scrollWidth
        -
        broadcastSlider.clientWidth
    );
}
broadcastNext.addEventListener(
    "click",
    function() {
        const maxScroll =
            getBroadcastMaxScroll();
        const nearEnd =
            broadcastSlider.scrollLeft
            >=
            maxScroll - 10;
        if (nearEnd) {
            broadcastSlider.scrollTo({
                left: 0,
                behavior: "smooth"
            });
        } else {
            broadcastSlider.scrollBy({
                left: getBroadcastDistance(),
                behavior: "smooth"
            });
        }
    }
);
broadcastPrev.addEventListener(
    "click",
    function() {
        const maxScroll =
            getBroadcastMaxScroll();
        const nearStart =
            broadcastSlider.scrollLeft
            <=
            10;
        if (nearStart) {
            broadcastSlider.scrollTo({
                left: maxScroll,
                behavior: "smooth"
            });
        } else {
            broadcastSlider.scrollBy({
                left: -getBroadcastDistance(),
                behavior: "smooth"
            });
        }
    }
);
/* VIDEO MODAL */
const videoModal =
    document.getElementById("videoModal");
const videoFrame =
    document.getElementById("videoFrame");
const videoModalTitle =
    document.getElementById("videoModalTitle");
const videoClose =
    document.getElementById("videoClose");
function openVideo(videoId, videoTitle) {
    videoFrame.src =
        "https://www.youtube.com/embed/"
        +
        videoId
        +
        "?autoplay=1&rel=0";
    videoModalTitle.textContent =
        videoTitle;
    videoModal
        .classList
        .add("open");
    document.body
        .classList
        .add("video-open");
}
function closeVideo() {
    videoModal
        .classList
        .remove("open");
    document.body
        .classList
        .remove("video-open");
    videoFrame.removeAttribute("src");
    videoModalTitle.textContent = "";
}
document
    .querySelectorAll("[data-video-id]")
    .forEach(
        function(button) {
            button.addEventListener(
                "click",
                function() {
                    openVideo(
                        button.dataset.videoId,
                        button.dataset.videoTitle
                    );
                }
            );
        }
    );
videoClose.addEventListener(
    "click",
    closeVideo
);
videoModal.addEventListener(
    "click",
    function(event) {
        if (
            event.target === videoModal
        ) {
            closeVideo();
        }
    }
);
/* PHOTO SLIDER */
const gallerySlider =
    document.getElementById("gallerySlider");
const galleryPrev =
    document.getElementById("galleryPrev");
const galleryNext =
    document.getElementById("galleryNext");
function getSlideDistance() {
    const firstCard =
        gallerySlider.querySelector(".slide-card");
    if (!firstCard) {
        return 300;
    }
    const sliderStyle =
        window.getComputedStyle(gallerySlider);
    const gap =
        parseFloat(sliderStyle.gap)
        || 18;
    return (
        firstCard
            .getBoundingClientRect()
            .width
        +
        gap
    );
}
function getMaxScroll() {
    return (
        gallerySlider.scrollWidth
        -
        gallerySlider.clientWidth
    );
}
galleryNext.addEventListener(
    "click",
    function() {
        const maxScroll =
            getMaxScroll();
        const nearEnd =
            gallerySlider.scrollLeft
            >=
            maxScroll - 10;
        if (nearEnd) {
            gallerySlider.scrollTo({
                left: 0,
                behavior: "smooth"
            });
        } else {
            gallerySlider.scrollBy({
                left: getSlideDistance(),
                behavior: "smooth"
            });
        }
    }
);
galleryPrev.addEventListener(
    "click",
    function() {
        const maxScroll =
            getMaxScroll();
        const nearStart =
            gallerySlider.scrollLeft
            <=
            10;
        if (nearStart) {
            gallerySlider.scrollTo({
                left: maxScroll,
                behavior: "smooth"
            });
        } else {
            gallerySlider.scrollBy({
                left: -getSlideDistance(),
                behavior: "smooth"
            });
        }
    }
);
/* PHOTO LIGHTBOX */
const galleryCards =
    Array.from(
        document.querySelectorAll(
            ".slide-card"
        )
    );
const lightbox =
    document.getElementById("lightbox");
const lightboxImage =
    document.getElementById("lightboxImage");
const lightboxTitle =
    document.getElementById("lightboxTitle");
const lightboxDescription =
    document.getElementById("lightboxDescription");
const lightboxClose =
    document.getElementById("lightboxClose");
const lightboxPrev =
    document.getElementById("lightboxPrev");
const lightboxNext =
    document.getElementById("lightboxNext");
let currentImageIndex = 0;
function showLightboxImage(index) {
    if (index < 0) {
        index =
            galleryCards.length - 1;
    }
    if (
        index >= galleryCards.length
    ) {
        index = 0;
    }
    currentImageIndex = index;
    const card =
        galleryCards[currentImageIndex];
    const image =
        card.dataset.image;
    const title =
        card.dataset.title || "";
    const description =
        card.dataset.description || "";
    lightboxImage.src =
        image;
    lightboxImage.alt =
        title || "솔솔한의원 사진";
    lightboxTitle.textContent =
        title;
    lightboxDescription.textContent =
        description;
}
function openLightbox(index) {
    showLightboxImage(index);
    lightbox
        .classList
        .add("open");
    document.body
        .classList
        .add("lightbox-open");
}
function closeLightbox() {
    lightbox
        .classList
        .remove("open");
    document.body
        .classList
        .remove("lightbox-open");
}
function previousLightboxImage() {
    showLightboxImage(
        currentImageIndex - 1
    );
}
function nextLightboxImage() {
    showLightboxImage(
        currentImageIndex + 1
    );
}
galleryCards.forEach(
    function(card,index) {
        card.addEventListener(
            "click",
            function() {
                openLightbox(index);
            }
        );
        card.addEventListener(
            "keydown",
            function(event) {
                if (
                    event.key === "Enter"
                    ||
                    event.key === " "
                ) {
                    event.preventDefault();
                    openLightbox(index);
                }
            }
        );
    }
);
lightboxClose.addEventListener(
    "click",
    closeLightbox
);
lightboxPrev.addEventListener(
    "click",
    previousLightboxImage
);
lightboxNext.addEventListener(
    "click",
    nextLightboxImage
);
lightbox.addEventListener(
    "click",
    function(event) {
        if (
            event.target === lightbox
        ) {
            closeLightbox();
        }
    }
);
/* KEYBOARD */
document.addEventListener(
    "keydown",
    function(event) {
        if (
            videoModal
                .classList
                .contains("open")
        ) {
            if (
                event.key === "Escape"
            ) {
                closeVideo();
            }
            return;
        }
        if (
            !lightbox
                .classList
                .contains("open")
        ) {
            return;
        }
        if (
            event.key === "Escape"
        ) {
            closeLightbox();
        }
        if (
            event.key === "ArrowLeft"
        ) {
            previousLightboxImage();
        }
        if (
            event.key === "ArrowRight"
        ) {
            nextLightboxImage();
        }
    }
);
/* MOBILE PHOTO SWIPE */
let touchStartX = 0;
let touchEndX = 0;
lightbox.addEventListener(
    "touchstart",
    function(event) {
        touchStartX =
            event
                .changedTouches[0]
                .screenX;
    },
    {
        passive: true
    }
);
lightbox.addEventListener(
    "touchend",
    function(event) {
        touchEndX =
            event
                .changedTouches[0]
                .screenX;
        const difference =
            touchStartX
            -
            touchEndX;
        if (
            Math.abs(difference)
            <
            50
        ) {
            return;
        }
        if (
            difference > 0
        ) {
            nextLightboxImage();
        } else {
            previousLightboxImage();
        }
    },
    {
        passive: true
    }
);
