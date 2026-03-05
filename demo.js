(function (window, $, undefined) {
    var _block_namespaces_ = window._block_namespaces_ || (window._block_namespaces_ = {});
    var name = "blockCon5444";
    var blockCon5444 = _block_namespaces_[name] || (_block_namespaces_[name] = {});
    $.extend(blockCon5444, {
        "init": init
    });

    async function init(nodeObj) {
        if (!!!nodeObj) {
            return;
        }

        var $selector = $('div[data-settingid=' + nodeObj.settingId + ']');

        if (leadComponentSite.slickSourceImport) {
            await leadComponentSite.slickSourceImport.leadInit({});
        }

        showList();
        $(window).resize(function () {
        });

        function showList() {
            var lis = $selector.find('.prod5444_list .ArticlePicList_Item').length;
            $selector.find('.prod5444_list').leadSlick({
                infinite: true,
                slidesToShow: 3,
                slidesToScroll: 1,
                dots: lis > 3,
                arrows: false,
                responsive: [
                    {
                        breakpoint: 900,
                        settings: {
                            slidesToShow: 2,
                            slidesToScroll: 1,
                            infinite: true,
                            dots: lis > 2
                        }
                    },
                    {
                        breakpoint: 500,
                        settings: {
                            slidesToShow: 1,
                            slidesToScroll: 1,
                            infinite: true,
                            dots: lis > 1
                        }
                    }
                ]
            });
        }
    }
})(window, jQuery);
