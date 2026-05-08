function mediaslider() {
  var mediaslider = [];
  document.querySelectorAll('.media-slider').forEach(function(Element, index) {
    var mediaid = Element.dataset.id;
    var media_autoplay = Element.dataset.autoplay;
    var isSingle = Element.dataset.single === 'true';
    let swiperObject = {
      loop: !isSingle,
      observeParents: true,
      observer: true,
      simulateTouch: eval(Element.dataset.draggable),
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
      on: {
        init: function() {
          // Unmute the video in the initial active slide if it has the data-unmute-video attribute
          const initialActiveSlide = this.slides[this.activeIndex];
          if (initialActiveSlide && initialActiveSlide.classList.contains('swiper-slide-active') && initialActiveSlide.getAttribute('data-unmute-video') === 'true') {
            unmuteVideosInSlide(initialActiveSlide);
          }
        },
        slideChange: function() {
          // Mute videos in the previous slide if it has the data-unmute-video attribute
          const previousSlide = this.slides[this.previousIndex];
          if (previousSlide && previousSlide.getAttribute('data-unmute-video') === 'true') {
            muteVideosInSlide(previousSlide);
          }

          // Unmute video in the active slide if it has the data-unmute-video attribute
          const activeSlide = this.slides[this.activeIndex];
          if (activeSlide && activeSlide.getAttribute('data-unmute-video') === 'true') {
            unmuteVideosInSlide(activeSlide);
          }
        },
      },
    };

    // Function to mute all videos in a given slide
    function muteVideosInSlide(slide) {
      const video = slide.querySelector('video');
        video.muted = true;
    }

    // Function to unmute all videos in a given slide
    function unmuteVideosInSlide(slide) {
      const video = slide.querySelector('video');
        video.muted = false;
    }

    if (eval(media_autoplay) == true) {
      swiperObject.autoplay = {
        delay: eval(Element.dataset.playtime)
      }
    }

    mediaslider[mediaid] = new Swiper(Element, swiperObject);
  });
}

mediaslider();