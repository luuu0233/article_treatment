(function (window, $, undefined) {
    var _block_namespaces_ = window._block_namespaces_ || (window._block_namespaces_ = {});
    var name = "block25164";
    var block25164 = _block_namespaces_[name] || (_block_namespaces_[name] = {});
    $.extend(block25164, {
      "init": init
    })
  
    function init(nodeObj){
      if(!!!nodeObj){
        return;
      }
      var $selector = $('div[data-settingid=' + nodeObj.settingId + ']');
      var option1 = {
          infinite: false,
          slidesToShow: 4,
          slidesToScroll: 1,
          adaptiveHeight: true,
          arrows: false,
          responsive: [
          {
              breakpoint: 2000,
              settings: {
              
              slidesToShow: 4,
              slidesToScroll: 1,
              }
          },{
              breakpoint: 1000,
              settings: {
              slidesToShow: 2,
              slidesToScroll: 1,
              }
          },
          {
              breakpoint: 640,
              settings: {
              slidesToShow: 1,
              slidesToScroll: 1,
              }
          },
              {
              breakpoint: 510,
              settings: {
                 slidesToShow: 1,
                dots: true,
              }
          }
          ]
      }
      var slideList = $selector.find('.block25164 .ALL');
      $selector.find('.leftClick').on('click', function() {
          slideList.slick('slickPrev');
      })
      $selector.find('.rightClick').on('click', function() {
          slideList.slick('slickNext');
      })
      
      var articleItemNum = $selector.find('.ArticlePicList_Item').length;
      if(articleItemNum <= 4){
          $selector.find('.arrowsjantou').addClass('allDisplayNone');
          slideList.css('width','100%');
          slideList.css('flex-wrap','wrap');
          slideList.css('display','flex');
      }else{
          slideList.not(".slick-initialized").slick(option1);
      }
    }
  })(window, jQuery);