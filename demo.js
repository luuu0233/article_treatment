(function (window, $, undefined) {
    var _block_namespaces_ = window._block_namespaces_ || (window._block_namespaces_ = {});
    var name = "blockCon9314";
    var blockCon9314 = _block_namespaces_[name] || (_block_namespaces_[name] = {});
    $.extend(blockCon9314, {
        "init": init
    });

    function init(nodeObj) {
        if (!!!nodeObj) {
            return;
        }

        var $selector = $('div[data-settingid=' + nodeObj.settingId + ']');
        $selector.find('style[styleDefault-block]').remove();

        function jumpCouponPageNum9314(settingId, pageNum, ajaxParam) {
            getUserCoupon9314(pageNum);
        }

        function getUserCoupon9314(pageNum) {
            if (pageNum === undefined) {
                pageNum = "1";
            }
            var ajaxUrl = "/phoenix/admin/component/dynamic/node/" + nodeObj.settingId + "/" + nodeObj.nodeId + "/" + nodeObj.appId;
            var ajaxOption = {
                url: ajaxUrl,
                type: "post",
                cache: false,
                data: {
                    appIsDev: nodeObj.appIsDev,
                    pageNum: pageNum,
                    infoGroupId: $selector.find(".pagination-ipt").attr("data-infoGroupId")
                },
                dataType: "html"
            };
            $.ajax(ajaxOption).done(function (response, textStatus, jqXHR) {
                $selector.find(".atrPage").html(response);
            }).always(function (response, textStatus, jqXHR) {
            });
        }

        window.jumpCouponPageNum9314 = jumpCouponPageNum9314;
    }
})(window, jQuery);