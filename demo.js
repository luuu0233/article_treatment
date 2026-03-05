(function (window, $, undefined) {
    var _block_namespaces_ = window._block_namespaces_ || (window._block_namespaces_ = {});
    var name = "blockCon11194";
    var blockCon11194 = _block_namespaces_[name] || (_block_namespaces_[name] = {});
    $.extend(blockCon11194, {
        "init": init
    })

    async function init(nodeObj) {
        if (!!!nodeObj) {
            return;
        }
        if (leadComponentSite.slickSourceImport) {
            await leadComponentSite.slickSourceImport.leadInit({});
        }
        var $selector = $('div[data-settingid=' + nodeObj.settingId + ']');

        var winWidth = $(window).width();
        var oneWidth = winWidth * 0.5;
        if (winWidth > 1200) {
            $selector.find(".wrapper").css("width", "100%");
            $selector.find(".tile").width(oneWidth);
        } else if (winWidth > 600) {
            $selector.find(".wrapper").css("width", "");
        } else {
            $selector.find(".wrapper").css("width", "");
            $selector.find(".tile").css("width", winWidth - 40);
        }

        $(window).resize(function () {
            setTimeout(function () {
                winWidth = $(window).width();
                oneWidth = winWidth * 0.5;
                if (winWidth > 1200) {
                    $selector.find(".wrapper").css("width", "100%");
                    $selector.find(".tile").width(oneWidth);
                } else if (winWidth > 600) {
                    $selector.find(".wrapper").css("width", "");
                } else {
                    $selector.find(".wrapper").css("width", "");
                    $selector.find(".tile").css("width", winWidth - 40);
                }
            }, 300)
        })

        var lis = $selector.find(".wrapper .ArticlePicList_Item").length;
        $selector.find(".wrapper").leadSlick({
            infinite: true,
            slidesToShow: 1,
            slidesToScroll: 1,
            variableWidth: true,
            centerMode: true,
            centerPadding: "0px",
            arrows: true,
            prevArrow: $selector.find(".prev"),
            nextArrow: $selector.find(".next"),
            dots: lis > 1,
            autoplay: true,
            autoplaySpeed: 3000,
            pauseOnHover: false,
            responsive: [{
                breakpoint: 1200,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    variableWidth: false,
                    centerMode: false,
                    arrows: false,
                    dots: lis > 1
                }
            }]
        })
    }
})(window, jQuery);
