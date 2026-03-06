(function (window, $, undefined) {
    var _block_namespaces_ = window._block_namespaces_ || (window._block_namespaces_ = {});
    var name = "blockCon23024";
    var blockCon23024 = _block_namespaces_[name] || (_block_namespaces_[name] = {});
    $.extend(blockCon23024, {
        "init": init
    })

    function init(nodeObj) {
        if (!!!nodeObj) {
            return;
        }
        var $selector = $('div[data-settingid=' + nodeObj.settingId + ']');
        $selector.find('style[styleDefault-block]').remove();//初始化移除默认样式
    }
})(window, jQuery);
