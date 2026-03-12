(function (window, $, undefined) {
    var _block_namespaces_ = window._block_namespaces_ || (window._block_namespaces_ = {});
    var name = "blockCon26564";
    var blockCon26564 = _block_namespaces_[name] || (_block_namespaces_[name] = {});
    $.extend(blockCon26564, {
        init: init
    });

    function init(nodeObj) {
        if (!!!nodeObj) {
            return;
        }

        var $selector = $('div[data-settingid=' + nodeObj.settingId + ']');

        // var $items = $selector.find(".ArticlePicList_Item");
        // $items.each(function () {
        //     var a = $(this).find(".ArticlePicList_ItemContentInnerA").attr("href");
        //     $(this).find(".asdf").attr("href", a);
        // });
    }
})(window, jQuery);
