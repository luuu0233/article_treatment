(function(window, $, undefined) {
    var _block_namespaces_ = window._block_namespaces_ || (window._block_namespaces_ = {});
    var name = "LA24234";
    var LA24234 = _block_namespaces_[name] || (_block_namespaces_[name] = {});
    $.extend(LA24234, {
        "init": innit
    })

    function innit(nodeObj) {
        if (!!!nodeObj) {
            return;
        }
        var $selector = $('div[data-settingid=' + nodeObj.settingId + ']');
         $selector.find('style[styleDefault-block]').remove();//初始化移除默认样式

        $selector.find('.Top .ArticlePicList_Item:gt(0)').css('display','none')
         $selector.find('.Top .ArticlePicList_Item:gt(0)').remove();
        $selector.find('.Bottom .ArticlePicList_Item:lt(1)').remove();
        $selector.find('.Bottom .ArticlePicList_Item:gt(2)').css('display','none');

        $selector.find('.Down').on('click',function(){
            $selector.find('.Bottom .ArticlePicList_Item').slideDown(300);
            $(this).css('display','none');
            $selector.find('.Up').css('display','block');
        })

        $selector.find('.Up').on('click',function(){
            $selector.find('.Bottom .ArticlePicList_Item:gt(2)').slideUp(100);
            $(this).css('display','none');
            $selector.find('.Down').css('display','block');
        })

        var lgth=$selector.find('.LA24234 .ArticlePicList_Item').length;
        console.log(lgth)
        if(lgth > 4){
            $selector.find('.Down').css('display','block');
        }else{
             $selector.find('.Down').css('display','none');
        }

        function Heights(){
            var imgHeight=$selector.find('.bag').height();
            console.log(imgHeight)
            $selector.find('.LA24234 .Box .Top .ArticlePicList_Item:first-child .ArticlePicList_ItemContent').height(imgHeight - 40)
        }

        var width = $(window).width();
        var $slick;
        if (width >= 800) {
            unslick()
        } else if (width < 800 && width >= 700) {
            unslick();
            slick1();
             Heights()
        } else {
            unslick();
            slick1();
             Heights()
        }

        var resizeTimer = null;
        $(window).resize(function() {
            if (resizeTimer)
                clearTimeout(resizeTimer);
            resizeTimer = setTimeout(function() {
                var width1 = $(window).width();
                  $selector.find('.LA24234 .Box .Top .ArticlePicList_Item:first-child .ArticlePicList_ItemContent').height("")
                if (width1 >= 800) {
                    unslick()
                } else if (width1 < 800 && width1 >= 700) {
                    unslick();
                    slick1();
                     Heights()
                } else {
                    unslick();
                    slick1();
                     Heights()
                }

            }, 100);

        })


        function slick1() {
            if (!$slick) {
                $slick = $selector.find('.Bottom').slick({
                    dots: true,
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    arrows: false,
                    infinite: true,
                    variableWidth: false,
                })

            }
        }

        function unslick() {
            if ($slick) {
                $slick.slick('unslick');
            }
            $slick = null;
        }

    } 

})(window, jQuery);