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
        var settingId = nodeObj.settingId;
        var $block = $('#location_' + settingId).length ? $('#location_' + settingId) : $('div[data-settingid=' + settingId + ']');
        var $indicators = $('#ppp_' + settingId + '>li');
        var $texts = $block.find('.texts>div');
        var timeId = setInterval(function () {
            for (var i = 0; i < $indicators.length; i++) {
                if ($indicators.eq(i)[0] && $indicators.eq(i)[0].className.indexOf('active') !== -1) {
                    $texts.eq(i).addClass("show");
                } else {
                    $texts.eq(i).removeClass("show");
                }
            }
        }, 500);
    }
})(window, jQuery);