(function (window, $, undefined) {
    var _block_namespaces_ = window._block_namespaces_ || (window._block_namespaces_ = {});
    var name = "blockCon14654";
    var blockCon14654 = _block_namespaces_[name] || (_block_namespaces_[name] = {});
    $.extend(blockCon14654, {
        "init": init
    })

    function init(nodeObj) {
        if (!!!nodeObj) {
            return;
        }
        var $selector = $('div[data-settingid=' + nodeObj.settingId + ']');
        var $slider;
        var winWidth = window.innerWidth;

        function createSlick() {
            if (!$slider) {
                $slider = $selector.find(".art").slick({
                    lazyLoad: 'ondemand',
                    slidesToShow: 5,
                    slidesToScroll: 5,
                    prevArrow: $selector.find(".owl-prev"),
                    nextArrow: $selector.find(".owl-next"),
                    arrows: true,
                    infinite: false,
                    responsive: [
                        {
                            breakpoint: 1200,
                            settings: {
                                slidesToShow: 4,
                                slidesToScroll: 4,
                            }
                        }, {
                            breakpoint: 990,
                            settings: {
                                slidesToShow: 3,
                                slidesToScroll: 3,
                            }
                        },
                        {
                            breakpoint: 768,
                            settings: {
                                slidesToShow: 2,
                                slidesToScroll: 2,
                            }
                        }, {
                            breakpoint: 510,
                            settings: {
                                slidesToShow: 1,
                                slidesToScroll: 1,
                            }
                        },
                    ]
                });
            }
        }

        function removeSlick() {
            if ($slider) {
                $slider.slick('unslick');
            }
            $slider = null;
        }
        createSlick();
    }
})(window, jQuery);