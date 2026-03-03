(function (window, $, undefined) {
    var _block_namespaces_ = window._block_namespaces_ || (window._block_namespaces_ = {});
    var name = "blockCon9324";
    var blockCon9324 = _block_namespaces_[name] || (_block_namespaces_[name] = {});
    $.extend(blockCon9324, {
        "init": init
    });

    async function init(nodeObj) {
        if (!!!nodeObj) {
            return;
        }

        if (leadComponentSite.slickSourceImport) {
            await leadComponentSite.slickSourceImport.leadInit({})
        }

        var $selector = $('div[data-settingid=' + nodeObj.settingId + ']');
        $selector.find('style[styleDefault-block]').remove();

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

        $(window).resize(function () {
            width = $(window).width();
            if (width > 700) {
                createSlick();
            } else {
                removeSlick();
            }
        });

        var $slider;

        function createSlick() {
            if (!$slider) {
                $slider = $selector.find('.wra').leadSlick({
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
                $slider.leadSlick('unslick');
            }
            $slider = null;
        }
    }
})(window, jQuery);