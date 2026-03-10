(function(window, $, undefined) {
    var _block_namespaces_ = window._block_namespaces_ || (window._block_namespaces_ = {});
    var name = "LA24244";
    var LA24244 = _block_namespaces_[name] || (_block_namespaces_[name] = {});
    $.extend(LA24244, {
        "init": innit
    })

    function innit(nodeObj) {
        if (!!!nodeObj) {
            return;
        }
        var $selector = $('div[data-settingid=' + nodeObj.settingId + ']');

        $selector.find(".ArticlePicList_Item").each(function(e) {
            var index = e + 1;
            $(this).find(".number").html("0" + index);
        })

        $selector.find('.ListS').slick({
            dots: true,
            infinite: false,
            speed: 500,
            slidesToShow: 3,
            slidesToScroll: 1,
            arrows: false,
            variableWidth: false,
            prevArrow: $selector.find('.Left'),
            nextArrow: $selector.find('.Right'),
            responsive: [{
                breakpoint: 1024,
                settings: {
                    slidesToShow: 2,
                }
            }, {
                breakpoint: 510,
                settings: {
                    dots: false,
                    slidesToShow: 1,
                    arrows: true,
                }
            }]
        });


        var lgth = $selector.find('.LA24244 .ArticlePicList_Item').length;
        var width = $(window).width();
        if (width >= 1200) {
            if (lgth > 3) {
                $selector.find('.slick-dots').css('display', 'flex');
            } else {
                $selector.find('.slick-dots').css('display', 'none');
            }
        } else if (width < 900 && width >= 768) {
            if (lgth > 2) {
                $selector.find('.slick-dots').css('display', 'flex');
            } else {
                $selector.find('.slick-dots').css('display', 'none');
            }
        }

        var resizeTimer = null;
        $(window).resize(function() {
            if (resizeTimer)
                clearTimeout(resizeTimer);
            resizeTimer = setTimeout(function() {
                var width1 = $(window).width();
                $selector.find('.slick-dots').css('display', '');
                if (width1 >= 1200) {
                    if (lgth > 3) {
                        $selector.find('.slick-dots').css('display', 'flex');
                    } else {
                        $selector.find('.slick-dots').css('display', 'none');
                    }
                } else if (width1 < 900 && width1 >= 768) {
                    if (lgth > 2) {
                        $selector.find('.slick-dots').css('display', 'flex');
                    } else {
                        $selector.find('.slick-dots').css('display', 'none');
                    }
                }
            }, 0);

        })

  


    }
})(window, jQuery);