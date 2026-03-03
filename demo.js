(function (window, $, undefined) {
    var _block_namespaces_ = window._block_namespaces_ || (window._block_namespaces_ = {});
    var name = "blockCon12164";
    var blockCon12164 = _block_namespaces_[name] || (_block_namespaces_[name] = {});
    $.extend(blockCon12164, {
        "init": init
    });

    async function init(nodeObj) {
        if (!!!nodeObj) {
            return;
        }

        var $selector = $('div[data-settingid=' + nodeObj.settingId + ']');

        $selector.find('style[styleDefault-block]').remove(); //初始化移除默认样式

        if (leadComponentSite.slickSourceImport) {
            await leadComponentSite.slickSourceImport.leadInit({});
        }

        var src = $selector.find(".first .title a").attr("href");
        $selector.find(".first").find(".but").attr("href", src);

        var lis = $selector.find(".wrapper .tile").length;

        $selector.find(".wrapper").leadSlick({
            infinite: true,
            slidesToShow: 2,
            slidesToScroll: 1,
            arrows: false,
            autoplay: true,
            autoplaySpeed: 3000,
            pauseOnHover: false,
            responsive: [
                {
                    breakpoint: 989,
                    settings: {
                        slidesToShow: 2,
                        dots: lis > 2
                    }
                },
                {
                    breakpoint: 760,
                    settings: {
                        slidesToShow: 1,
                        dots: lis > 1
                    }
                }
            ]
        });
    }
})(window, jQuery);

