(function (window, $, undefined) {
    var _block_namespaces_ = window._block_namespaces_ || (window._block_namespaces_ = {});
    var name = "blockCon8189";
    var blockCon8189 = _block_namespaces_[name] || (_block_namespaces_[name] = {});
    $.extend(blockCon8189, {
        "init": init
    });

    function init(nodeObj) {
        if (!!!nodeObj) {
            return;
        }

        var $selector = $('div[data-settingid=' + nodeObj.settingId + ']');

        var html = $selector.find('.title').html();
        if (!$.trim(html)) {
            $selector.find('.title').css('margin-bottom', '0');
        } else {
            $selector.find('.title').css('margin-bottom', '20px');
        }
    }
})(window, jQuery);
