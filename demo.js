(function(window, $, undefined) {
    var _block_namespaces_ = window._block_namespaces_ || (window._block_namespaces_ = {});
    var name = "block9324";
    var block9324 = _block_namespaces_[name] || (_block_namespaces_[name] = {});
    $.extend(block9324, {
        "init": init
    })

    function init(nodeObj) {
        if (!!!nodeObj) {
            return;
        }
        var $selector = $('div[data-settingid=' + nodeObj.settingId + ']');
        $selector.find('style[styleDefault-block]').remove(); //初始化移除默认样式
        // 后续代码
        // $selector.find(".buttonTile").eq(0).addClass("buttonActive");
        // $selector.find(".buttonTile").each(function(e) {
        //     $(this).eq(e).click(function() {
        //         $(this).eq(e).addClass("buttonActive");
        //         $(this).eq(e).siblings(".buttonTile").removeClass("buttonActive");
        //     })
        // })


        var width = $(window).width();
        if (width > 700) {
            createSlick();
        } else {
            removeSlick();
        }
            var length = $selector.find(".slick-dots").find("li").length;
        if (length == 1) {
            $selector.find(".slick-dots").hide();
        } else {
            $selector.find(".slick-dots").show();
        }
        $(window).resize(function() {
            width = $(window).width();
            if (width > 700) {
                createSlick();
            } else {
                removeSlick();
            }
        })
    
        var $slider;

        function createSlick() {
            if (!$slider) {
                $slider = $selector.find('.wra').slick({
                    infinite: false,
                    slidesToShow: 3,
                    slidesToScroll: 1,
                    arrows: false,
                    dots: true
                });
            }
        }

        function removeSlick() {
            if ($slider) {
                $slider.slick('unslick');
            }
            $slider = null;
        }


    }
})(window, jQuery);