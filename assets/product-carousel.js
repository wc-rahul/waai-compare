function productcarousel(){
  var productslider=[];
  document.querySelectorAll('.product-carousel').forEach(function(Element,index){
    let productid = Element.dataset.id;
    let outer_carousel = Element.closest('.carousel-rowouter');
    let swiperObject={
      loop:eval(Element.dataset.loop),
      slidesPerView: "auto",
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