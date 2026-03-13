(function (window, $, undefined) {
    var _block_namespaces_ = window._block_namespaces_ || (window._block_namespaces_ = {});
    var name = "WRfAKpUpZtNO";
    var WRfAKpUpZtNO = _block_namespaces_[name] || (_block_namespaces_[name] = {});
    $.extend(WRfAKpUpZtNO, {
"init": init
    })

    function init(nodeObj) {
        if (!!!nodeObj) {
            return;
        }
        var $selector = $('div[data-settingid=' + nodeObj.settingId + ']');

	                    var carousel = $selector.find("#caroufredsel_147");
        
                    carousel.carouFredSel({
                        responsive: true,
                        width: '100%',
                        items: {
                            width: 800,
                            height: 'variable',
                            visible: {
                                min: 1,
                                max: 2
                            },
                            minimum: 1
                        },
                        scroll: {
                            items: 1,
                            fx: "scroll",
                            easing: "swing",
                            duration: 500,
                            queue: true
                        },
                        auto: false,
                        next: $selector.find("#carousel_147_next"),
                        prev: $selector.find("#carousel_147_prev"),
                        swipe: {
                            onTouch: true
                        }
                    });
    }
})(window, jQuery);