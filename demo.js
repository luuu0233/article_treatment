(function (window, $, undefined) {
    var _block_namespaces_ = window._block_namespaces_ || (window._block_namespaces_ = {});
    var name = "blockCon24234";
    var blockCon24234 = _block_namespaces_[name] || (_block_namespaces_[name] = {});
    $.extend(blockCon24234, {
        "init": init
    });

    async function init(nodeObj) {
        if (!!!nodeObj) {
            return;
        }
        var $selector = $('div[data-settingid=' + nodeObj.settingId + ']');
        $selector.find('style[styleDefault-block]').remove();

        $selector.find('.Top .ArticlePicList_Item:gt(0)').css('display', 'none');
        $selector.find('.Top .ArticlePicList_Item:gt(0)').remove();
        $selector.find('.Bottom .ArticlePicList_Item:lt(1)').remove();
        $selector.find('.Bottom .ArticlePicList_Item:gt(2)').css('display', 'none');

        $selector.find('.Down').on('click', function () {
            $selector.find('.Bottom .ArticlePicList_Item').slideDown(300);
            $(this).css('display', 'none');
            $selector.find('.Up').css('display', 'block');
        });

        $selector.find('.Up').on('click', function () {
            $selector.find('.Bottom .ArticlePicList_Item:gt(2)').slideUp(100);
            $(this).css('display', 'none');
            $selector.find('.Down').css('display', 'block');
        });

        var lgth = $selector.find('.blockCon24234 .ArticlePicList_Item').length;
        if (lgth > 4) {
            $selector.find('.Down').css('display', 'block');
        } else {
            $selector.find('.Down').css('display', 'none');
        }

        function Heights() {
            var imgHeight = $selector.find('.bag').height();
            $selector.find('.blockCon24234 .Box .Top .ArticlePicList_Item:first-child .ArticlePicList_ItemContent').height(imgHeight - 40);
        }

        var width = $(window).width();
        var $slick;
        if (width >= 800) {
            unslick();
        } else {
            unslick();
            await slick1();
            Heights();
        }

        var resizeTimer = null;
        $(window).resize(function () {
            if (resizeTimer)
                clearTimeout(resizeTimer);
            resizeTimer = setTimeout(async function () {
                var width1 = $(window).width();
                $selector.find('.blockCon24234 .Box .Top .ArticlePicList_Item:first-child .ArticlePicList_ItemContent').height("");
                if (width1 >= 800) {
                    unslick();
                } else {
                    unslick();
                    await slick1();
                    Heights();
                }
            }, 100);
        });

        async function slick1() {
            if (!$slick) {
                if (leadComponentSite && leadComponentSite.slickSourceImport) {
                    await leadComponentSite.slickSourceImport.leadInit({});
                }
                var lis = $selector.find('.Bottom .ArticlePicList_Item').length;
                $slick = $selector.find('.Bottom').leadSlick({
                    dots: lis > 1,
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    arrows: false,
                    infinite: true,
                    variableWidth: false,
                });
            }
        }

        function unslick() {
            if ($slick) {
                try {
                    $slick.leadSlick('unslick');
                } catch (e) {}
            }
            $slick = null;
        }
    }
})(window, jQuery);