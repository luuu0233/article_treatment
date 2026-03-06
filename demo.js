(function (window, $, undefined) {
    var _block_namespaces_ = window._block_namespaces_ || (window._block_namespaces_ = {});
    var name = "blockCon2071";
    var blockCon2071 = _block_namespaces_[name] || (_block_namespaces_[name] = {});
    $.extend(blockCon2071, {
        "init": init
    });

    async function init(nodeObj) {
        if (!nodeObj) {
            return;
        }

        if (window.leadComponentSite && leadComponentSite.slickSourceImport) {
            await leadComponentSite.slickSourceImport.leadInit({});
        }

        var $root = $('div[data-settingid=' + nodeObj.settingId + ']');
        var $selector = $root.find('div[data-auto_uuid=' + nodeObj.nodeId + ']');

        $selector.find('.scrollNews-list0908').leadSlick({
            autoplay: true,
            autoplaySpeed: 2500,
            slidesToShow: 3,
            slidesToScroll: 1,
            arrows: true,
            prevArrow: $root.find('.scrollNews-prev0908'),
            nextArrow: $root.find('.scrollNews-next0908'),
            responsive: [{
                breakpoint: 1200,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 1,
                    infinite: true
                }
            }, {
                breakpoint: 989,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1
                }
            }, {
                breakpoint: 480,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1
                }
            }]
        });
    }
})(window, jQuery);
