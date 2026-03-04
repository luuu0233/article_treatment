(function (window, $, undefined) {
    var _block_namespaces_ = window._block_namespaces_ || (window._block_namespaces_ = {});
    var name = "prod5444";
    var prod5444 = _block_namespaces_[name] || (_block_namespaces_[name] = {});
    $.extend(prod5444, {
        "init": init
    })

    function init(nodeObj) {
        if (!!!nodeObj) {
            return;
        }

        var $selector = $('div[data-settingid=' + nodeObj.settingId + ']');

        // setSlideChange();
        showList();
        $(window).resize(function () {
            // setSlideChange();
        });

        function showList(){
             $selector.find('.prod5444_list').slick({
                    infinite: true,
                    slidesToShow: 3,
                    slidesToScroll: 1,
                    dots: false,
                    arrows: false,
                    responsive: [
                        {
                            breakpoint: 900,
                            settings: {
                                slidesToShow: 2,
                                slidesToScroll: 1,
                                infinite: true,
                                dots: true
                            }
                        },
                        {
                            breakpoint: 500,
                            settings: {
                                slidesToShow: 1,
                                slidesToScroll: 1,
                                infinite: true,
                                dots: true
                            }
                        }]
                });
        }

          function setSlideChange() {
            var _width = $(window).width();
            console.log(_width);
            if (_width <= 1000) {
                console.log('小屏幕');
                var _hasClass = $selector.find('.prod5444_list').hasClass("hasSlick");
                if (_hasClass){
                    return;
                }
                $selector.find('.prod5444_list').addClass("hasSlick");
                $selector.find('.prod5444_list').slick({
                    infinite: true,
                    slidesToShow: 2,
                    slidesToScroll: 1,
                    dots: true,
                    arrows: false,
                    responsive: [
                        {
                            breakpoint: 500,
                            settings: {
                                slidesToShow: 1,
                                slidesToScroll: 1,
                                infinite: true,
                                dots: true,
                                // arrows: false,
                            }
                        }]
                });
            } else if(_width > 1000 && $selector.find('.prod5444_list').hasClass("hasSlick")){
                 console.log('大屏幕');
                 $selector.find('.prod5444_list').slick('unslick');
                 $selector.find('.prod5444_list').removeClass("hasSlick")
            }
        }
    }
})(window, jQuery);