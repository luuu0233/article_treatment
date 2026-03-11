(function (window, $, undefined) {
    var _block_namespaces_ = window._block_namespaces_ || (window._block_namespaces_ = {});
    var name = "blockCon25244";
    var blockCon25244 = _block_namespaces_[name] || (_block_namespaces_[name] = {});
    $.extend(blockCon25244, {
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

        $selector.find('.Box_img .arr_list').leadSlick({
            dots: true,
            slidesToShow: 3,
            slidesToScroll: 1,
            arrows: false,
            infinite: false,
            variableWidth: false
        });

        var lgt = $selector.find(".Box_img .ArticlePicList_Item").length;
        if (lgt > 3) {
            $selector.find(".slick-dots").css("display", "inline-flex");
        } else {
            $selector.find(".slick-dots").css("display", "none");
        }
    }
})(window, jQuery);