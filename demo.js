(function (window, $, undefined) {
    var _block_namespaces_ = window._block_namespaces_ || (window._block_namespaces_ = {});
    var name = "xlx13";
    var xlx13 = _block_namespaces_[name] || (_block_namespaces_[name] = {});
    $.extend(xlx13, {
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
                var $img = $target.parents(".xlx13-item").find(".headlines-content-img");
                $placeholder.attr("src", $img.attr("src"));
            }
        }

        function initModule() {
            resizeHandler()
            $placeholder.attr("src", $(imgs[0]).attr("src"));
            $wrapper.mouseover(mouseoverHandler);
            $(window).resize(resizeHandler);
            if (isDevlopmentMode) {
                checkId = setInterval(resizeHandler, 250);
            }
        }
        
        initModule();


        // var html=$selector.find('.xlx13-item').eq(0).find('.ImgTt').html();
        //          $selector.find('.imgbox').html(html)

    }
})(window, jQuery);