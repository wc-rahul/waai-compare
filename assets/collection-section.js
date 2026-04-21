var swiper3;

function swiperCardColl() {
  if (document.querySelector(".product-images.swiper")) {
    if (window.innerWidth <= 575) {
      console.log("initSwiper");
      swiper3 = new Swiper(".product-images.swiper", {
        slidesPerView: 1,
        loop: true,
        spaceBetween: 1
      });
    } else {
      if (swiper3) {
        swiper3.destroy(true, true);
        swiper3 = null;
      }
    }
  }
}

swiperCardColl();
document.addEventListener('DOMContentLoaded', function () {
  swiperCardColl();
  window.addEventListener("resize", swiperCardColl);
});


var lastScroll = 0;
window.addEventListener('scroll', function() {
  var topHeader = document.querySelector('#collection-grid');
  var sPage = topHeader.offsetTop - window.pageYOffset;
  if (sPage < 0) {
    let scrollCount = window.pageYOffset;
    if (scrollCount > lastScroll) {
      document.querySelector('body').classList.remove('up');
      document.querySelector('body').classList.add('down');
    } else if (scrollCount < lastScroll) {
      document.querySelector('body').classList.remove('down');
      document.querySelector('body').classList.add('up');
    }
    lastScroll = scrollCount;
  }else{
    document.querySelector('body').classList.remove('up');
  }
  
});  



var advance = function advance() {
    if(typeof quickAddButton == 'function'){
      quickAddButton();
    }

    swiperCardColl();
  }
  var infinitescroll = {
    scolljs: function(){
      var endlessScroll = new Ajaxinate({
        container: '#product-grid',
        pagination: '#AjaxinatePagination',
        loadingText: document.getElementById('AjaxinatePagination').dataset.text,
        callback: swiperCardColl, advance,
        //offset: 200
      });
    }
  }
  infinitescroll.scolljs();
  document.addEventListener('scroll', function(e) {
  	var totalpage = document.querySelector('#AjaxinatePagination a')?.dataset?.page ?? sessionStorage?.getItem('totalpage');
    var pos = document.documentElement.scrollTop;
    sessionStorage.setItem('scrollPos',pos)
	//sessionStorage.scrollPos = document.documentElement.scrollTop;
	sessionStorage.totalpage = totalpage;
  });


  if (window.performance && window.performance.navigation.type == window.performance.navigation.TYPE_BACK_FORWARD) {
     var scrollTop= sessionStorage.getItem('scrollPos')
	 
    var buttonTop = document.querySelector('#AjaxinatePagination');
    var buttonScroll = buttonTop.offsetTop - window.scrollY;
	document.documentElement.scrollTop = scrollTop ??  document.body.scrollTop;

   // window.scrollTo(0, 0);
      if(buttonScroll < scrollTop) {
      var buttonScroll = buttonTop.offsetTop - window.scrollY ;
    	scrollManualy(buttonScroll);
    } else {
       scrollManualy(scrollTop);
    }

	function scrollManualy(scrollTop1){
    
		scrollTop1 = parseInt(scrollTop1);
		window.scrollTo(0,scrollTop1)
 		setTimeout(function(){
          if(buttonScroll < scrollTop) {
          buttonScroll = buttonTop.offsetTop ;
          	scrollManualy(buttonScroll);
          } else {  
          	//scrollManualy(scrollTop);
            window.scrollTo(0,scrollTop)
            return false;
          }
          // if(window.scrollY < buttonScroll){
          //     scrollManualy(scrollTop)
          // }
		},500);
      
	 }
   
  }