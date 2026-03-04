(function(window, $, undefined) {
    var _block_namespaces_ = window._block_namespaces_ || (window._block_namespaces_ = {});
    var name = "QX-103540411";
    var QX103540411 = _block_namespaces_[name] || (_block_namespaces_[name] = {});
    $.extend(QX103540411, {
        "init": init
    })

    function init(nodeObj) {
        if (!!!nodeObj) {
            return;
        }
        var $selector = $('div[data-settingid=' + nodeObj.settingId + ']');
        // 后续代码
        var $slider;
        var winWidth = $(window).width();
        var firstHtml = $selector.find(".art .ArticlePicList_Item:nth-child(1)").html();
        $selector.find(".left").html(firstHtml);

        function createSlick() {
            if (!$slider) {
                $slider = $selector.find(".art").slick({
                    lazyLoad: 'ondemand',
                    slidesToShow: 4,
                    slidesToScroll: 1,
                    adaptiveHeight: true,
                    vertical: true,
                    verticalSwiping: true,
                    infinite: false,
                    prevArrow: $selector.find(".prev"),
                    nextArrow: $selector.find(".next"),
                });
            }
        }

        function removeSlick() {
            if ($slider) {
                $slider.slick('unslick');
            }
            $slider = null;
        }
        if (winWidth > 510) {
            createSlick();
        } else {
            removeSlick()
        }
        $(window).resize(function() {
            var winWidth1 = $(window).width();
            if (winWidth1 > 510) {
                createSlick();
            } else {
                removeSlick()
            }
        })

    }
})(window, jQuery);