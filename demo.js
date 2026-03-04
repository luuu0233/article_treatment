(function (window, $, undefined) {
    var _block_namespaces_ = window._block_namespaces_ || (window._block_namespaces_ = {});
    var name = "blockCon10354";
    var blockCon10354 = _block_namespaces_[name] || (_block_namespaces_[name] = {});

    $.extend(blockCon10354, {
        "init": init
    });

    async function init(nodeObj) {
        if (!!!nodeObj) {
            return;
        }

        var $selector = $('div[data-settingid=' + nodeObj.settingId + ']');
        var $slider;
        var winWidth = $(window).width();
        var firstHtml = $selector.find(".art .ArticlePicList_Item:nth-child(1)").html();

        $selector.find(".left").html(firstHtml);

        if (window.leadComponentSite && leadComponentSite.slickSourceImport) {
            await leadComponentSite.slickSourceImport.leadInit({});
        }

        function createSlick() {
            if (!$slider) {
                $slider = $selector.find(".art").leadSlick({
                    lazyLoad: 'ondemand',
                    slidesToShow: 4,
                    slidesToScroll: 1,
                    adaptiveHeight: true,
                    vertical: true,
                    verticalSwiping: true,
                    infinite: false,
                    prevArrow: $selector.find(".prev"),
                    nextArrow: $selector.find(".next")
                });
            }
        }

        function removeSlick() {
            if ($slider) {
                $slider.leadSlick('unslick');
            }
            $slider = null;
        }

        if (winWidth > 510) {
            createSlick();
        } else {
            removeSlick();
        }

        $(window).resize(function () {
            var winWidth1 = $(window).width();
            if (winWidth1 > 510) {
                createSlick();
            } else {
                removeSlick();
            }
        });
    }
})(window, jQuery);
