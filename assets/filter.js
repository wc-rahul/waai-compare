document.addEventListener('DOMContentLoaded', () => {
  setupEventListeners();
});
function setupEventListeners() {
  const checkboxes = document.querySelectorAll('.filter-box .facet-list input.check');
  const productCounts = document.querySelectorAll('.product-count');
  const filterBtn = document.querySelectorAll('.collection-mobile-bottom');
  let countOnLoad = 0;
  const checkedInputsOnLoad = document.querySelectorAll('input.check:checked');
  countOnLoad = checkedInputsOnLoad.length;
  if (document.querySelector(".amount-left").classList.contains("active") || document.querySelector(".amount-right").classList.contains("active")) {
    countOnLoad = countOnLoad + 1;
  }
  productCounts.forEach((productCount) => {
    if (countOnLoad > 0) {
      productCount.innerText = `(${countOnLoad})`;
      const filterBtns = document.querySelectorAll('.collection-mobile-bottom .collection-filter-btn');
      if (filterBtns.length > 0) {
        filterBtns.forEach((checkbox) => {
          checkbox.classList.add('active');
        });
      }
    } else {
      productCount.innerText = '';
      const filterBtns = document.querySelectorAll('.collection-mobile-bottom .collection-filter-btn');
      if (filterBtns.length > 0) {
        filterBtns.forEach((checkbox) => {
          checkbox.classList.remove('active');
        });
      }
    }
  });
  filterBtn.forEach((checkbox) => {
    checkbox.addEventListener('click', () => {
      const checkedInputs = document.querySelectorAll('input.check:checked');
      let count = checkedInputs.length;
      productCounts.forEach((productCount) => {
        if (count > 0) {
          // if (document.querySelector(".amount-left").classList.contains("active") || document.querySelector(".amount-right").classList.contains("active")) {
          //   count = count + 1;
          // }
          productCount.innerText = `(${count})`;
          const filterBtns = document.querySelectorAll('.collection-mobile-bottom.collection-filter-btn');
          if (filterBtns.length > 0) {
            filterBtns.forEach((checkbox) => {
              checkbox.classList.add('active');
            });
          }
        } else {
          productCount.innerText = '';
          const filterBtns = document.querySelectorAll('.collection-mobile-bottom.collection-filter-btn');
          if (filterBtns.length > 0) {
            filterBtns.forEach((checkbox) => {
              checkbox.classList.remove('active');
            });
          }
        }
      });
    });
  });
}
window.addEventListener('load', setupEventListeners);

document.addEventListener('DOMContentLoaded', function() {
  attachEventListeners();
});

function attachEventListeners() {
  document.querySelectorAll('.active_filter_div facet-remove a').forEach(function (element) {
    element.addEventListener('click', function (event) {
      event.preventDefault();
      var newUrl = this.getAttribute('href');
      window.history.pushState({}, '', newUrl);
      fetchCollectionMainSection()
      setupEventListeners()
    });
  });
}

function fetchCollectionMainSection() {
  var url = window.location.href;
  fetch(url)
    .then(response => response.text())
    .then(html => {
      var parser = new DOMParser();
      var doc = parser.parseFromString(html, 'text/html');
      if (doc.querySelector('.collection-active-filter') != null) {
       var mainSectionContent = doc.querySelector('.collection-active-filter').innerHTML;
       document.querySelector('.collection-active-filter').innerHTML = mainSectionContent; 
      }
      if (doc.querySelector('#collection-grid') != null) {
       var mainSectionContent = doc.querySelector('#collection-grid').innerHTML;
       document.querySelector('#collection-grid').innerHTML = mainSectionContent; 
      }
      if (doc.querySelector('.snippet-collection-filter #form-facet .filter-box') != null) {
       var mainSectionContent = doc.querySelector('.snippet-collection-filter #form-facet .filter-box').innerHTML;
       document.querySelector('.snippet-collection-filter #form-facet .filter-box').innerHTML = mainSectionContent; 
      }
      attachEventListeners();
      setupEventListeners();
      filterprice();
    })
    .catch(error => {
      console.error('Error fetching collection main section:', error);
    });
}



class FacetFiltersForm extends HTMLElement {
  constructor() {
    super();
    this.debouncedOnSubmit = debounce((event) => {
      this.onSubmitHandler(event);
      document.querySelector('body').classList.remove('open-filter','open-sort');
      typeof infinitescroll == 'object' && typeof infinitescroll?.scolljs == 'function' && infinitescroll?.scolljs()
    }, 500);
      //this.querySelector('form').addEventListener('input', this.debouncedOnSubmit.bind(this));
      const applyfilter = this.querySelector('.apply-filter');
      if (applyfilter) applyfilter.addEventListener('click', this.debouncedOnSubmit.bind(this));    
      const filterbtn = this.querySelector('.filter-button');
      const sortbtn = this.querySelector('.sort-button');
      if (applyfilter) applyfilter.addEventListener('click',function(e){
          document.querySelector('body').classList.remove('active_overlay','z-index-100');
          document.querySelector('.snippet-collection-filter').classList.remove('active');

        // const productCount = document.querySelectorAll('.collection-grid .product-item');
        // const length = productCount.length;

        // setTimeout(() => {
        //   console.log(length)
        // }, "5000");
        
      });    
      if (sortbtn) sortbtn.addEventListener('click',function(e){
      document.querySelector('body').classList.toggle('open-sort');
      document.querySelector('body').classList.remove('open-filter','open-drawer','open-menu','open-search');
    });
      if(document.querySelector('.sort-box')){
      this.querySelector('.sort-box').addEventListener('input', this.debouncedOnSubmit.bind(this));
    }
    
    }
  static setListeners() {
      const onHistoryChange = (event) => {
      const searchParams = event.state ? event.state.searchParams : FacetFiltersForm.searchParamsInitial;
      if (searchParams === FacetFiltersForm.searchParamsPrev) return;
      FacetFiltersForm.renderPage(searchParams, null, false);

    // on one filter active add class
      const checkedInputs = document.querySelectorAll('.filter-box input:checked');
      let length = checkedInputs.length;
      // Check if price range is active
      if (document.querySelector(".filter-box .range-wrap .amount-wrap .amount-left")?.classList.contains("active") || 
          document.querySelector(".filter-box range-wrap .amount-wrap .amount-right")?.classList.contains("active")) {
        length = length + 1;
      }
      if(length > 0){
        document.querySelector('.filter-top-inner .btn').classList.add('active')
      }else{
        document.querySelector('.filter-top-inner .btn').classList.remove('active')
      }
    // on one filter active add class
        
    }
    window.addEventListener('popstate', onHistoryChange);
    
  }
  static renderPage(searchParams, event, updateURLHash = true) {
    FacetFiltersForm.searchParamsPrev = searchParams;
    const sections = FacetFiltersForm.getSections();
    sections.forEach((section) => {
      const url = `${window.location.pathname}?section_id=${section.section}&${searchParams}`;
      const filterDataUrl = element => element.url === url;
      FacetFiltersForm.filterData.some(filterDataUrl) ?
        FacetFiltersForm.renderSectionFromCache(filterDataUrl, event) :
      FacetFiltersForm.renderSectionFromFetch(url, event);
    });
    if (updateURLHash) FacetFiltersForm.updateURLHash(searchParams);
  }
  static renderSectionFromFetch(url, event) {
    fetch(url)
    .then(response => response.text())
    .then((responseText) => {
      const html = responseText;
      FacetFiltersForm.filterData = [...FacetFiltersForm.filterData, { html, url }];
      FacetFiltersForm.renderFilters(html, event);
      FacetFiltersForm.renderProductGridContainer(html);
      //FacetFiltersForm.renderActiveFilter(html);
      typeof infinitescroll == 'object' && typeof infinitescroll?.scolljs == 'function' && infinitescroll?.scolljs()
      if(typeof quickAddButton == 'function'){
        quickAddButton();
      }
    });

      // on one filter active add class

    
      // const checkedInputs = document.querySelectorAll('.filter-box input:checked');
      // const length = checkedInputs.length;
      // if(length > 0){
      //   document.querySelector('.filter-top-inner .btn').classList.add('active')
      // }else{
      //   document.querySelector('.filter-top-inner .btn').classList.remove('active')
      // }

    
      // on one filter active add class
    setupEventListeners();
    attachEventListeners();
    
    }
      static renderSectionFromCache(filterDataUrl, event) {
      const html = FacetFiltersForm.filterData.find(filterDataUrl).html;
      FacetFiltersForm.renderFilters(html, event);
      FacetFiltersForm.renderProductGridContainer(html);
      //FacetFiltersForm.renderActiveFilter(html);
      if(typeof quickAddButton == 'function'){
        quickAddButton();
      }
        // setupEventListeners();
        // attachEventListeners();
    }
      static renderProductGridContainer(html) {
      document.getElementById('collection-grid').innerHTML = new DOMParser().parseFromString(html, 'text/html').getElementById('collection-grid').innerHTML;
      document.getElementById('collection-active-filter').innerHTML = new DOMParser().parseFromString(html, 'text/html').getElementById('collection-active-filter').innerHTML;
        // var productCount= new DOMParser().parseFromString(html, 'text/html').getElementById('collection-grid').querySelector('.collection-grid').dataset.count;
        // setupEventListeners();
        attachEventListeners();
        // document.querySelector(".main-apply-filter .product-count").innerText = `(${productCount})`;
    }
      static renderFilters(html, event) {
      const parsedHTML = new DOMParser().parseFromString(html, 'text/html');
      const facetDetailsElements =
        parsedHTML.querySelectorAll('.filter-index');
      const matchesIndex = (element) => {
      const jsFilter = event ? event.target.closest('.filter-index') : undefined;
      return jsFilter ? element.dataset.index === jsFilter.dataset.index : false;
    }
          const facetsToRender = Array.from(facetDetailsElements).filter(element => !matchesIndex(element));
    facetsToRender.forEach((element) => {
      document.querySelector(`.filter-index[data-index="${element.dataset.index}"]`).innerHTML = element.innerHTML;
    });
        setupEventListeners();
        attachEventListeners();
  }
  static updateURLHash(searchParams) {
    history.pushState({ searchParams }, '', `${window.location.pathname}${searchParams && '?'.concat(searchParams)}`);
  }
  static getSections() {
    return [
      {
        section: document.getElementById('collection-grid').dataset.id,
      }
    ]
  }
  onSubmitHandler(event) {    
    event.preventDefault();
    const formData = new FormData(event.target.closest('form'));
    // Check if the availability parameter already exists
    if (!formData.has('filter.v.availability')) {
      formData.append('filter.v.availability', '1');
    }
    const searchParams = new URLSearchParams(formData).toString();
    FacetFiltersForm.renderPage(searchParams, event);    
  }
}
FacetFiltersForm.filterData = [];
FacetFiltersForm.searchParamsInitial = window.location.search.slice(1);
FacetFiltersForm.searchParamsPrev = window.location.search.slice(1);
customElements.define('facet-filters-form', FacetFiltersForm);
FacetFiltersForm.setListeners();
function filterprice(){
  var inputLeft = document.querySelector(".price-left");
  var inputRight = document.querySelector(".price-right");
  var amountLeft = document.querySelector(".amount-left .amount-percentage");
  var amountRight = document.querySelector(".amount-right .amount-percentage");
  var thumbLeft = document.querySelector(".price-slider > .thumb.left");
  var thumbRight = document.querySelector(".price-slider > .thumb.right");
  var range = document.querySelector(".price-slider > .range");
  function setLeftValue() {
    var _this = inputLeft,
        min = parseInt(_this.min),
        max = parseInt(_this.max);
    _this.value = Math.min(parseInt(_this.value), parseInt(inputRight.value) - 1);
    var percent = ((_this.value - min) / (max - min)) * 100;
    thumbLeft.style.left = percent + "%";
    amountLeft.innerHTML = _this.value;
    range.style.left = percent + "%";

    if (_this.value > 0) {
      document.querySelector('.amount-left').classList.add('active')
    }else{
      document.querySelector('.amount-left').classList.remove('active')
    }
  }
  setLeftValue();
  
  var _fix = document.querySelector('.price-right').value
  
  function setRightValue() {
    var _this = inputRight,
        min = parseInt(_this.min),
        max = parseInt(_this.max);
    _this.value = Math.max(parseInt(_this.value), parseInt(inputLeft.value) + 1);
    var percent = ((_this.value - min) / (max - min)) * 100;
    thumbRight.style.right = (100 - percent) + "%";
    amountRight.innerHTML = _this.value;
    range.style.right = (100 - percent) + "%";
    _this.style.zIndex  = 3;
    
    if (_this.value < parseInt(_fix)) {
      document.querySelector('.amount-right').classList.add('active')
    }else{
      document.querySelector('.amount-right').classList.remove('active')
    }
  }
  setRightValue();
  inputLeft.addEventListener("input", setLeftValue);
  inputRight.addEventListener("input", setRightValue);
}
if(document.querySelector('.range-wrap')){
  filterprice();
}
function debounce(fn, wait) {
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn.apply(this, args), wait);
  };
}
function fnBrowserDetect(){
  let userAgent = navigator.userAgent;
  let browserName;
  if(userAgent.match(/chrome|chromium|crios/i)){
    browserName = "chrome";
  }else if(userAgent.match(/firefox|fxios/i)){
    browserName = "firefox";
  }  else if(userAgent.match(/safari/i)){
    browserName = "safari";
  }else if(userAgent.match(/opr\//i)){
    browserName = "opera";
  } else if(userAgent.match(/edg/i)){
    browserName = "edge";
  }else{
    browserName="no-browser";
  }
  document.getElementById('MainContent').classList.add(browserName);
}
fnBrowserDetect()

// document.querySelectorAll('.main-apply-filter').forEach(function (element) {
//   element.addEventListener('click', function (event) {
//     event.preventDefault();
//     fetchCollectionMainSection();
//   });
// });

// function fetchCollectionMainSection() {
//   var url = window.location.href;
//   fetch(url)
//     .then(response => response.text())
//     .then(html => {
//       var parser = new DOMParser();
//       var doc = parser.parseFromString(html, 'text/html');
//       if (doc.querySelector('.collection-active-filter .active_filter_div') != null) {
//        var mainSectionContent = doc.querySelector('.collection-active-filter .active_filter_div').innerHTML;
//        document.querySelector('.collection-active-filter .active_filter_div').innerHTML = mainSectionContent; 
//       }
//     })
//     .catch(error => {
//       console.error('Error fetching collection main section:', error);
//     });
// }










