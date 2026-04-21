var init = false;
    var swiper;
    function swiperCard() {
      if (window.innerWidth <= 991) {
        if (!init) {
          init = true;
          swiper = new Swiper(".also-like-slider.swiper", {
            loop: true,
            pagination: {
              el: ".swiper-pagination",
            },
            breakpoints: {
              0: {
                slidesPerView: 1,
                spaceBetween: 0,
                enabled:true,
              },
              768: {
                slidesPerView: 2,
                spaceBetween: 10,
                enabled:true,
              }
            }
          });
        }
      } else if (init) {
        swiper.destroy();
        init = false;
      }
    }
    swiperCard();
    window.addEventListener("resize", swiperCard);





var quanity_box = document.querySelectorAll('.quantity-box');
var update_button = document.querySelector('.button-update');
if(quanity_box){
  quanity_box.forEach(function(quantitywrap){
    var quantity_minus = quantitywrap.querySelector(".quantity-minus");
    var quantity_add = quantitywrap.querySelector(".quantity-plus");
    var quantity = quantitywrap.querySelector(".quantity-input input");
    const minimum = 0;
    if(quantity_minus){
      quantity_minus.addEventListener("click", function(){
        if (quantity.value <= minimum) {
          quantity_minus.disabled = true;
          return;
        } else {
          quantity_minus.disabled = false;
        }
        quantity.value--;
        if(update_button){
          update_button.click();
        }
      });
    }
    if(quantity_add){
      quantity_add.addEventListener("click", function() {
        if (quantity.value > minimum) {
          quantity_minus.disabled = false;
        }
        quantity.value++;
        if(update_button){
          update_button.click();
        }
      });
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  if (window.innerWidth <= 767) {
    const rightCartTop = document.querySelector('.right-cart-top');
    const stickyElement = document.querySelector('.main-cart-total .final-total');
    
    if (rightCartTop && stickyElement) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          const rect = rightCartTop.getBoundingClientRect();

          if (entry.isIntersecting || rect.top < 0) {
            stickyElement.classList.remove('not-sticky');
          } else if (rect.top > window.innerHeight) {
            stickyElement.classList.add('not-sticky');
          }
        });
      }, {
        threshold: 0
      });
      
      observer.observe(rightCartTop);
      
      window.addEventListener('scroll', () => {
        const rect = rightCartTop.getBoundingClientRect();
        if (rect.top < 0) {
          stickyElement.classList.remove('not-sticky');
        }
      }, { passive: true });
    }
  }
});

















