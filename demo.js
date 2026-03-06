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
        var $selector = $('div[data-settingid=' + nodeObj.settingId + ']');
        if (leadComponentSite.slickSourceImport) {
            await leadComponentSite.slickSourceImport.leadInit({})
        }
        var length = $selector.find(".article-tile ").length;
        var lis = length;
        var pageSize = parseInt(nodeObj.pageSize || "20", 10) || 20;
        var needCarousel = pageSize > 1;
        if (!needCarousel || length == 2) {
            $selector.find(".prev").css("visibility", "hidden");
            $selector.find(".next").css("visibility", "hidden");
        } else {
            $selector.find(".prev").css("visibility", "visible");
            $selector.find(".next").css("visibility", "visible");
        }
        $selector.find(".slide-wra").leadSlick({
            infinite: true,
            slidesToShow: 2,
            slidesToScroll: 1,
            arrows: needCarousel,
            prevArrow: needCarousel ? $selector.find(".prev") : null,
            nextArrow: needCarousel ? $selector.find(".next") : null,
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

        var dotLength = $selector.find(".slick-dots").find("li").length;
        if (!needCarousel || dotLength == 1) {
            $selector.find(".slick-dots").hide();
        } else {
            $selector.find(".slick-dots").show();
        }
        $(window).resize(function() {

            setTimeout(function() {
                dotLength = $selector.find(".slick-dots").find("li").length;
                if (!needCarousel || dotLength == 1) {
                    $selector.find(".slick-dots").hide();
                } else {
                    $selector.find(".slick-dots").show();
                }
            }, 100)
        });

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
