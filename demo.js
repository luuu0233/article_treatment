(function (window, $, undefined) {
    var _block_namespaces_ = window._block_namespaces_ || (window._block_namespaces_ = {});
    var name = "blockCon20044";
    var blockCon20044 = _block_namespaces_[name] || (_block_namespaces_[name] = {});
    $.extend(blockCon20044, {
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

        $selector.find('style[styleDefault-block]').remove();

        var num = $selector.find('.pagination').length;
        console.log(num);
        if (num == "0") {
            $selector.find('.box_img_open').css('display', 'block');
        } else {
            $selector.find('.box_img_open').css('display', 'none');
        }

        $selector.find('.box_img_off').css('display', 'none');
        $selector.find('.ArticlePicList_Item:gt(5)').css('display', 'none');

        $selector.find('.box_img_open').on('click', function () {
            $selector.find('.ArticlePicList_Item:gt(5)').slideDown(200);
            $(this).hide();
            $selector.find('.box_img_off').show();
        });
        $selector.find('.box_img_off').on('click', function () {
            $selector.find('.ArticlePicList_Item:gt(5)').slideUp(200);
            $(this).hide();
            $selector.find('.box_img_open').show();
        });

        var width = $(window).width();
        var lgth = $selector.find('.ArticlePicList_Item').length;
        var $slick;
        if (width >= 1200) {
            $selector.find('.ArticlePicList_Item:gt(5)').css('display', 'none');
            if (lgth > 6) {
                $selector.find('.box_img_open').css('display', 'block');
            } else {
                $selector.find('.box_img_open').css('display', 'none');
            }
        } else if (width < 1200 && width >= 800) {
            $selector.find('.ArticlePicList_Item:gt(5)').css('display', 'none');
            if (lgth > 6) {
                $selector.find('.box_img_open').css('display', 'block');
            } else {
                $selector.find('.box_img_open').css('display', 'none');
            }
        } else if (width < 800 && width >= 510) {
            slick2();
            $selector.find('.ArticlePicList_Item').show();
        } else {
            slick1();
            $selector.find('.ArticlePicList_Item').show();
        }

        var resizeTimer = null;
        $(window).resize(function () {
            if (resizeTimer) {
                clearTimeout(resizeTimer);
            }
            resizeTimer = setTimeout(function () {
                var width1 = $(window).width();
                var lgth1;
                if (width1 >= 1200) {
                    unslick();
                    lgth1 = $selector.find('.ArticlePicList_Item').length;
                    $selector.find('.ArticlePicList_Item:gt(5)').css('display', 'none');
                    $selector.find('.box_img_off').css('display', 'none');
                    $selector.find('.box_img_open').css('display', 'block');
                    if (lgth1 > 6) {
                        $selector.find('.box_img_open').css('display', 'block');
                    } else {
                        $selector.find('.box_img_open').css('display', 'none');
                    }
                } else if (width1 < 1200 && width1 >= 800) {
                    unslick();
                    lgth1 = $selector.find('.ArticlePicList_Item').length;
                    $selector.find('.ArticlePicList_Item:gt(5)').css('display', 'none');
                    $selector.find('.box_img_off').css('display', 'none');
                    $selector.find('.box_img_open').css('display', 'block');
                    if (lgth1 > 6) {
                        $selector.find('.box_img_open').css('display', 'block');
                    } else {
                        $selector.find('.box_img_open').css('display', 'none');
                    }
                } else if (width1 < 800 && width1 >= 510) {
                    unslick();
                    slick2();
                    $selector.find('.ArticlePicList_Item').show();
                } else {
                    unslick();
                    slick1();
                    $selector.find('.ArticlePicList_Item').show();
                }
            }, 100);
        });

        function slick1() {
            if (!$slick) {
                var lis = $selector.find('.box_bag_atr .ArticlePicList_Item').length;
                $slick = $selector.find('.box_bag_atr').leadSlick({
                    dots: lis > 1,
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    arrows: true,
                    prevArrow: $selector.find('.box_img_left'),
                    nextArrow: $selector.find('.box_img_right'),
                    autoplay: false,
                    autoplaySpeed: 2000,
                    infinite: true
                });
            }
        }

        function slick2() {
            if (!$slick) {
                var lis = $selector.find('.box_bag_atr .ArticlePicList_Item').length;
                $slick = $selector.find('.box_bag_atr').leadSlick({
                    dots: lis > 2,
                    slidesToShow: 2,
                    slidesToScroll: 1,
                    arrows: true,
                    prevArrow: $selector.find('.box_img_left'),
                    nextArrow: $selector.find('.box_img_right'),
                    autoplaySpeed: 2000,
                    infinite: true,
                    autoplay: false
                });
            }
        }

        function unslick() {
            if ($slick) {
                $slick.leadSlick('unslick');
            }
            $slick = null;
        }
    }
})(window, jQuery);
