(function(window, $, undefined) {
    var _block_namespaces_ = window._block_namespaces_ || (window._block_namespaces_ = {});
    var name = "qin13784";
    var qin13784 = _block_namespaces_[name] || (_block_namespaces_[name] = {});
    $.extend(qin13784, {
        "init": innit
    })

    function innit(nodeObj) {
        if (!!!nodeObj) {
            return;
        }
        var $selector = $('div[data-settingid=' + nodeObj.settingId + ']');
        var $slider;
        var winWidth = window.innerWidth;

        function createSlick() {
            if (!$slider) {
                $slider = $selector.find(".art").slick({
                    lazyLoad: 'ondemand',
                    slidesToShow: 5,
                    slidesToScroll: 5,
                    prevArrow: $selector.find(".owl-prev"),
                    nextArrow: $selector.find(".owl-next"),
                    arrows: true,
                    infinite: false,
                    responsive:[
                         {
                            breakpoint: 1200,
                            settings: {
                               slidesToShow: 4,
                                slidesToScroll: 4,
                            }
                        },{
                            breakpoint: 990,
                            settings: {
                               slidesToShow: 3,
                                slidesToScroll: 3,
                            }
                        },
                        {
                            breakpoint: 768,
                            settings: {
                               slidesToShow: 2,
                                slidesToScroll: 2,
                            }
                        },{
                            breakpoint: 510,
                            settings: {
                               slidesToShow: 1,
                                slidesToScroll: 1,
                            }
                        },
                    ]
                });
            }
        }

        function removeSlick() {
            if ($slider) {
                $slider.slick('unslick');
            }
            $slider = null;
        }
        createSlick();
        // setTimeout(function() {
        //     if (winWidth > 767) {
        //         createSlick();
        //     } else {
                
        //         removeSlick();
        //     }
        // }, 10);

        // $(window).resize(function() {
            
        //     var winWidth1 = window.innerWidth;
        //     console.log(winWidth1)
        //     if (winWidth1 > 767) {
        //         createSlick();
        //     } else {
        //         removeSlick();
        //     }
        // })

    }
})(window, jQuery);