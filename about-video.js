const aboutMedia = document.getElementById('aboutMedia');
const aboutVideo = document.getElementById('aboutVideo');
const playIcon = document.querySelector('.about-play-icon');

if (aboutMedia && aboutVideo && playIcon) {
    const showIcon = () => {
        playIcon.style.opacity = '1';
        playIcon.style.visibility = 'visible';
    };

    const hideIcon = () => {
        playIcon.style.opacity = '0';
        playIcon.style.visibility = 'hidden';
    };

    const playVideo = () => {
        const currentSrc = aboutVideo.src;
        if (!currentSrc.includes('autoplay=1')) {
            aboutVideo.src = `${currentSrc.includes('?') ? currentSrc + '&' : currentSrc + '?'}autoplay=1`;
        }
        hideIcon();
    };

    const pauseVideo = () => {
        const currentSrc = aboutVideo.src;
        aboutVideo.src = currentSrc.replace(/([?&])autoplay=1/g, '');
        showIcon();
    };

    aboutMedia.addEventListener('mouseenter', playVideo);
    aboutMedia.addEventListener('mouseleave', pauseVideo);
    aboutMedia.addEventListener('mouseenter', hideIcon);
    aboutMedia.addEventListener('mouseleave', showIcon);
}
