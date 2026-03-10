(function (window, $, undefined) {
    var _block_namespaces_ = window._block_namespaces_ || (window._block_namespaces_ = {});
    var name = "blockCon3481";
    var blockCon3481 = _block_namespaces_[name] || (_block_namespaces_[name] = {});
    $.extend(blockCon3481, {
        "init": init
    });

    function init(nodeObj) {
        if (!!!nodeObj) {
            return;
        }
        var $selector = $('div[data-settingid=' + nodeObj.settingId + ']');
        var timeId = setInterval(function () {
            for (var i = 0; i < $selector.find("#ppp>li").length; i++) {
                if ($selector.find("#ppp>li").eq(i)[0].className == "active") {
                    $selector.find(".texts>div").eq(i).addClass("show");
                } else {
                    $selector.find(".texts>div").eq(i).removeClass("show");
                }
            }
        }, 500);
    }
})(window, jQuery);