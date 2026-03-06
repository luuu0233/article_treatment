(function(window, $, undefined) {
    var _block_namespaces_ = window._block_namespaces_ || (window._block_namespaces_ = {});
    var name = "block10584";
    var block10584 = _block_namespaces_[name] || (_block_namespaces_[name] = {});
    $.extend(block10584, {
        "init": init
    })

    function init(nodeObj) {
        if (!!!nodeObj) {
            return;
        }
        var $selector = $('div[data-settingid=' + nodeObj.settingId + ']');
        // 后续代码
        var length = $selector.find(".article-tile ").length;
        if (length == 2) {
            $selector.find(".prev").css("visibility", "hidden");
            $selector.find(".next").css("visibility", "hidden");
        } else {
            $selector.find(".prev").css("visibility", "visible");
            $selector.find(".next").css("visibility", "visible");
        }
        $selector.find(".slide-wra").slick({
            infinite: true,
            slidesToShow: 2,
            slidesToScroll: 1,
            arrows: true,
            prevArrow: $selector.find(".prev"),
            nextArrow: $selector.find(".next"),
            responsive: [{
                breakpoint: 1200,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                    dots: true,
                    arrows: false,
                }
            }, {
                breakpoint: 600,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    dots: true,
                    arrows: false,
                }
            }, ]
        })

        var dotLength = $selector.find(".slick-dots").find("li").length;
        if (dotLength == 1) {
            $selector.find(".slick-dots").hide();
        } else {
            $selector.find(".slick-dots").show();
        }
        $(window).resize(function() {

            setTimeout(function() {
                dotLength = $selector.find(".slick-dots").find("li").length;
                if (dotLength == 1) {
                    $selector.find(".slick-dots").hide();
                } else {
                    $selector.find(".slick-dots").show();
                }
            }, 100)
        });

        // 兼容性问题
        $(function() {
            // p兼容性
            $(".block-10584 .tile .textWra").each(function(i) {
                var divH = $(this).height();
                var $p = $("p", $(this)).eq(0);
                var _H5H = $('.h5Style',$(this)).eq(0);
                // console.log($(_H5H).height());
                while ($p.outerHeight() > divH-$(_H5H).height()) {
                    $p.text($p.text().replace(/(\s)*([a-zA-Z0-9]+|\W)(\.\.\.)?$/, "..."));
                };
            });
        });
    }
})(window, jQuery);