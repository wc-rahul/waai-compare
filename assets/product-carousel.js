// function productcarousel(){
//   var productslider=[];
//   document.querySelectorAll('.product-carousel').forEach(function(Element,index){
//     let productid = Element.dataset.id;
//     let outer_carousel = Element.closest('.carousel-rowouter');
//     let swiperObject={
//       loop:eval(Element.dataset.loop),
//       slidesPerView: "auto",
//       mousewheel: {
//         releaseOnEdges: true,
//       },
//       scrollbar: {
//         el: ".swiper-scrollbar",
//       }
//     };    
//     productslider[productid]=new Swiper(Element,swiperObject);
//   });
// }
// productcarousel();

function productcarousel(){
  var productslider=[];
  document.querySelectorAll('.product-carousel').forEach(function(Element,index){
    let productid = Element.dataset.id;
    let outer_carousel = Element.closest('.carousel-rowouter');
    let swiperObject={
      loop:eval(Element.dataset.loop),
      slidesPerView: 4.1,
      spaceBetween: 20,
      breakpoints: {
        0: {
          slidesPerView: 1.624,
          spaceBetween: 1,
        },
        576: {
          slidesPerView: 2.5,
          spaceBetween: 5,
        },
        768: {
          slidesPerView: 3.5,
          spaceBetween: 10,
        },
        992: {
          slidesPerView: 4.1,
          spaceBetween: 20,
        }
      },
      mousewheel: {
        releaseOnEdges: true,
      },
      scrollbar: {
        el: ".swiper-scrollbar",
      }
    };    
    productslider[productid]=new Swiper(Element,swiperObject);
  });
}
productcarousel();