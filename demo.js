(function (window, $, undefined) {
    var _block_namespaces_ = window._block_namespaces_ || (window._block_namespaces_ = {});
    var name = "blockCon2761";
    var blockCon2761 = _block_namespaces_[name] || (_block_namespaces_[name] = {});
    $.extend(blockCon2761, {
        "init": init
    })

    function init(nodeObj) {
        if (!!!nodeObj) {
            return;
        }
        var $selector = $('div[data-settingid=' + nodeObj.settingId + ']'),
            log = console.log.bind(console),
            $wrapper = $selector.find(".xlx13-article-wrapper"),
            $imgWrapper = $selector.find(".xlx13-img-wrapper"),
            $listWrapper = $selector.find(".xlx13-article-wrapper > .backstage-blocksEditor-wrap");
            imgs = $selector.find(".xlx13-article-wrapper img"),
            isDevlopmentMode = $("title").html() === "领动云营销平台",
            ratio = 1,// width/height
            $placeholder = $selector.find(".xlx13-img-wrapper img"),
            checkId = -1;

        function getTheRatio() {
            var length = imgs.length,
                ans = -1;
            for (var i = 0; i < length; i++) {
                var result = $(imgs[i]).width() / $(imgs[i]).height();
                if (result > ans) ans = result;
            }

            return ans;
        }

        function resizeHandler () {
            if ($(window).width() <= 968) {
                $imgWrapper.css("height", "auto");
            } else {
                $imgWrapper.css("height", $listWrapper.height());
            }
        }

        function mouseoverHandler (event) {
            var $target = $(event.target),
                className = $target.attr("class");
            if (className === "ArticlePicList_ItemContentInnerBox") {
                var $block = $target.closest(".blockCon2761");
                var $img = $target.closest(".xlx13-item").find(".headlines-content-img");
                var $blockPlaceholder = $block.find(".xlx13-img-wrapper img");
                if ($img.length && $blockPlaceholder.length) {
                    $blockPlaceholder.attr("src", $img.attr("src")).attr("alt", $img.attr("alt") || "");
                }
            }
        }

        function initModule() {
            resizeHandler()
            $placeholder.attr("src", $(imgs[0]).attr("src")).attr("alt", $(imgs[0]).attr("alt") || "");
            $wrapper.mouseover(mouseoverHandler);
            $(window).resize(resizeHandler);
            if (isDevlopmentMode) {
                checkId = setInterval(resizeHandler, 250);
            }
        }

        initModule();
    }
})(window, jQuery);
