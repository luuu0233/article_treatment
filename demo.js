(function(window, $, undefined) {
    var _block_namespaces_ = window._block_namespaces_ || (window._block_namespaces_ = {});
    var name = "LA25244";
    var LA25244 = _block_namespaces_[name] || (_block_namespaces_[name] = {});
    $.extend(LA25244, {
        "init": innit
    })

    function innit(nodeObj) {
        if (!!!nodeObj) {
            return;
        }
        var $selector = $('div[data-settingid=' + nodeObj.settingId + ']');

        $selector.find('.Box_img .arr_list').slick({
            dots: true,
            slidesToShow: 3,
            slidesToScroll: 1,
            arrows: false,
            infinite: false,
            variableWidth: false,
        })

        var lgt = $selector.find(".Box_img .ArticlePicList_Item").length;
        if (lgt > 3) {
            $selector.find(".slick-dots").css("display", "inline-flex");
        } else {
            $selector.find(".slick-dots").css("display", "none");
        }

    }

})(window, jQuery);