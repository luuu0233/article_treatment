(function(window, $, undefined) {
    var _block_namespaces_ = window._block_namespaces_ || (window._block_namespaces_ = {});
    var name = "blockCon10584";
    var blockCon10584 = _block_namespaces_[name] || (_block_namespaces_[name] = {});
    $.extend(blockCon10584, {
        "init": init
    })

    async function init(nodeObj) {
        if (!!!nodeObj) {
            return;
        }
        if (leadComponentSite.slickSourceImport) {
            await leadComponentSite.slickSourceImport.leadInit({})
        }
        var $selector = $('div[data-settingid=' + nodeObj.settingId + ']');

        var length = $selector.find(".article-tile").length;
        var lis = length;
        $selector.find(".slide-wra").leadSlick({
            infinite: true,
            slidesToShow: 2,
            slidesToScroll: 1,
            prevArrow: $selector.find(".prev"),
            nextArrow: $selector.find(".next"),
            responsive: [{
                breakpoint: 1200,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                    dots: lis > 2,
                    arrows: false,
                }
            }, {
                breakpoint: 600,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    dots: lis > 1,
                    arrows: false,
                }
            }, ]
        })


        $selector.find(".tile .textWra").each(function(i) {
            var divH = $(this).height();
            var $p = $("p", $(this)).eq(0);
            var _H5H = $('.h5Style', $(this)).eq(0);
            while ($p.outerHeight() > divH - $(_H5H).height()) {
                $p.text($p.text().replace(/(\s)*([a-zA-Z0-9]+|\W)(\.\.\.)?$/, "..."));
            };
        });
    }
})(window, jQuery);