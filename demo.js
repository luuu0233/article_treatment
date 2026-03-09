(function (window, $, undefined) {
    var _block_namespaces_ = window._block_namespaces_ || (window._block_namespaces_ = {});
    var name = "blockCon25164";
    var blockCon25164 = _block_namespaces_[name] || (_block_namespaces_[name] = {});
    $.extend(blockCon25164, {
        "init": init
    });

    async function init(nodeObj) {
        if (!!!nodeObj) {
            return;
        }
        var $selector = $('div[data-settingid=' + nodeObj.settingId + ']');
        if (leadComponentSite.slickSourceImport) {
            await leadComponentSite.slickSourceImport.leadInit({});
        }
        var slideList = $selector.find('.blockCon25164 .ALL');
        var articleItemNum = $selector.find('.ArticlePicList_Item').length;
        var option1 = {
            infinite: false,
            slidesToShow: 4,
            slidesToScroll: 1,
            // adaptiveHeight: true,
            arrows: true,
            prevArrow: $selector.find('.leftClick'),
            nextArrow: $selector.find('.rightClick'),
            responsive: [
                {
                    breakpoint: 2000,
                    settings: {
                        slidesToShow: 4,
                        slidesToScroll: 1,
                    }
                },
                {
                    breakpoint: 1000,
                    settings: {
                        slidesToShow: 2,
                        slidesToScroll: 1,
                    }
                },
                {
                    breakpoint: 640,
                    settings: {
                        slidesToShow: 1,
                        slidesToScroll: 1,
                    }
                },
                {
                    breakpoint: 510,
                    settings: {
                        slidesToShow: 1,
                        dots: articleItemNum > 1,
                    }
                }
            ]
        };
        if (articleItemNum <= 4) {
            $selector.find('.arrowsjantou').addClass('allDisplayNone');
            slideList.css('width', '100%');
            slideList.css('flex-wrap', 'wrap');
            slideList.css('display', 'flex');
        } else {
            slideList.not(".slick-initialized").leadSlick(option1);
        }
    }
})(window, jQuery);
