(function (window, $, undefined) {
    var _block_namespaces_ = window._block_namespaces_ || (window._block_namespaces_ = {});
    var name = "blockCon17464";
    var blockCon17464 = _block_namespaces_[name] || (_block_namespaces_[name] = {});
    $.extend(blockCon17464, {
        "init": init
    });

    async function init(nodeObj) {
        if (!!!nodeObj) {
            return;
        }
        var $selector = $('div[data-settingid=' + nodeObj.settingId + ']');
        $selector.find('style[styleDefault-block]').remove();

        async function go() {
            if ($('body').width() <= 450) {
                if ($selector.find('.slick').children().length <= 0) {
                    if (leadComponentSite.slickSourceImport) {
                        await leadComponentSite.slickSourceImport.leadInit({});
                    }
                    var $cloneDiv = $selector.find('.text3').clone(false);
                    $selector.find('.slick').append($cloneDiv);
                    $selector.find('.text3:eq(0)').css('display', 'none');
                    $selector.find('.app17464').css('padding-bottom', '30px');
                    var lis = $selector.find('.slick .text3 .ArticlePicList_Item').length;
                    $selector.find('.slick .text3').leadSlick({
                        dots: lis > 1,
                        infinite: true,
                        arrows: false
                    });
                    $selector.find('.slick-slide').css('height', 'auto');
                }
            } else {
                $selector.find('.text3').css('display', 'flex');
                $selector.find('.slick').empty();
                $selector.find('.app17464').css('padding-bottom', '0px');
            }
            if ($selector.find('.pagination').length > 0) {
                $selector.find('.text3').css('display', 'flex');
                $selector.find('.slick').empty();
                $selector.find('.app17464').css('padding-bottom', '0px');
                if ($('body').width() <= 450) {
                    $selector.find('.app17464 .ArticlePicList_Item').width('100%');
                } else {
                    $selector.find('.app17464 .ArticlePicList_Item').width('calc(100% / 3 - 20px)');
                }
            }
        }
        await go();
        $(window).on('resize', function () {
            go();
        });
    }
})(window, jQuery);
