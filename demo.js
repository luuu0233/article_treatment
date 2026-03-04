(function(window, $, undefined) {
    var _block_namespaces_ = window._block_namespaces_ || (window._block_namespaces_ = {});
    var name = "LA2381";
    var LA2381 = _block_namespaces_[name] || (_block_namespaces_[name] = {});
    $.extend(LA2381, {
        "init": init
    })

    function init(nodeObj) {
        if (!!!nodeObj) {
            return;
        }
        var $selector = $('div[data-settingid=' + nodeObj.settingId + ']');

        $selector.find(".item_other_flex").each(function(index,element){            
             var html=$(element).html();
             if (index > 0 && index < 4) {
                 $selector.find(".bag").append("<div>"+html+"</div>")
             }
             
        })



    }
})(window, jQuery);