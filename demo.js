(function (window, $, undefined) {
    var _block_namespaces_ = window._block_namespaces_ || (window._block_namespaces_ = {});
    var name = 'blockCon18614';
    var blockCon18614 = _block_namespaces_[name] || (_block_namespaces_[name] = {});

    $.extend(blockCon18614, {
        init: init
    });

    async function init(nodeObj) {
        if (!!!nodeObj) {
            return;
        }

        var $selector = $('div[data-settingid=' + nodeObj.settingId + ']');

        if (window.leadComponentSite && leadComponentSite.slickSourceImport) {
            await leadComponentSite.slickSourceImport.leadInit({});
        }

        var slick18614 = {
            dots: true,
            infinite: true,
            arrows: false,
            slidesToShow: 1,
            slidesToScroll: 1
        };

        var slider = $selector.find('.articalWrap18614');

        function resize() {
            if ($(window).width() <= 600) {
                slider.not('.slick-initialized').leadSlick(slick18614);
            } else if (slider.hasClass('slick-initialized')) {
                slider.leadSlick('unslick');
            }
        }

        resize();

        $(window).on('resize', function () {
            setTimeout(function () {
                resize();
            }, 300);
        });
    }
})(window, jQuery);
