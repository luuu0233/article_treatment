(function(window, $, undefined) {
    var _block_namespaces_ = window._block_namespaces_ || (window._block_namespaces_ = {});
    var name = "block11194";
    var block11194 = _block_namespaces_[name] || (_block_namespaces_[name] = {});
    $.extend(block11194, {
        "init": init
    })

    function init(nodeObj) {
        if (!!!nodeObj) {
            return;
        }
        var $selector = $('div[data-settingid=' + nodeObj.settingId + ']');
        // 后续代码

        var winWidth = $(window).width();
        var oneWidth = winWidth * 0.5;
        if (winWidth > 1200) {
            $selector.find(".wrapper").width(winWidth);
            $selector.find(".tile").width(oneWidth);
        } else if (winWidth > 600) {
            $selector.find(".wrapper").css("width","");
        } else {
            $selector.find(".wrapper").css("width","");
            $selector.find(".tile").css("width", winWidth - 40);
        }


        $(window).resize(function() {
            setTimeout(function() {
                winWidth = $(window).width();
                oneWidth = winWidth * 0.5;
                if (winWidth > 1200) {
                    $selector.find(".wrapper").width(winWidth);
                    $selector.find(".tile").width(oneWidth);
                } else if (winWidth > 600) {
                    $selector.find(".wrapper").css("width","");
                } else {
                    $selector.find(".wrapper").css("width","");
                    $selector.find(".tile").css("width", winWidth - 40);
                }
            }, 300)
        })
        $selector.find(".wrapper").slick({
            infinite: true,
            slidesToShow: 1,
            slidesToScroll: 1,
            variableWidth: true,
            centerMode: true,
            centerPadding: "0px",
            arrows: true,
            prevArrow: $selector.find(".prev"),
            nextArrow: $selector.find(".next"),
            dots: false,
            autoplay:true,
            autoplaySpeed: 3000,
            pauseOnHover: false,
            dots:true,
            responsive: [{
                    breakpoint: 1200,
                    settings: {
                        slidesToShow: 1,
                        slidesToScroll: 1,
                        variableWidth: false,
                        centerMode: false,
                        arrows: false,
                        dots:true
                    }

                },

            ]
        })



    }
})(window, jQuery);