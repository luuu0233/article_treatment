(function(window, $, undefined) {
    var _block_namespaces_ = window._block_namespaces_ || (window._block_namespaces_ = {});
    var name = "blockCon23934";
    var blockCon23934 = _block_namespaces_[name] || (_block_namespaces_[name] = {});
    $.extend(blockCon23934, {
        "init": init
    })


    function init(nodeObj) {
        if (!!!nodeObj) {
            return;
        }


        var $selector = $('div[data-settingid=' + nodeObj.settingId + ']');



        var v = 0;
        $selector.find('.ArticlePicList_Item').each(function(e) {
            $(this).on('click', function() {
                $(this).find('.ArticlePicList_ItemContent').addClass('active');
                $(this).find('.bagNone').addClass('active');
                $(this).find('.Afterbackground').addClass('active');
                $(this).find('.ArticlePicList_ItemContentInnerA').addClass('active');
                $(this).find('.Icon').addClass('active');
                $(this).addClass('active');
                $(this).siblings().find('.ArticlePicList_ItemContent').removeClass('active');
                $(this).siblings().find('.bagNone').removeClass('active');
                $(this).siblings().find('.Afterbackground').removeClass('active');
                $(this).siblings().find('.ArticlePicList_ItemContentInnerA').removeClass('active');
                $(this).siblings().find('.Icon').removeClass('active');
                $(this).siblings().removeClass('active')
            })
           var row = Math.round($(this).find(".TitleNmae").height() / parseFloat($(this).find(".TitleNmae").css('line-height')));
           console.log('row',row)
            if (row === 2) {
                $(this).addClass('Top1');
            } else if (row === 1) {
                $(this).addClass('Top2');
            }

            if (row === 2) {
                v = $selector.find('.ArticlePicList_Item .ArticlePicList_ItemContent').addClass('Top5');
            }

        })

        var width = $(window).width();
        var width1 = $selector.find('.blockCon23934').width();
        // console.log(width1)
        if (width < 510) {
            $selector.find('.ArticlePicList_Item:gt(2)').css('display', 'none');
            $selector.find('.down').on('click', function() {
                $selector.find('.ArticlePicList_Item').slideDown(300);
                $selector.find('.up').css('display', 'block');
                $(this).css('display', 'none');
                $selector.find('.ArticlePicList_Item').each(function(e) {
                    var row1 = Math.round($(this).find(".TitleNmae").height() / parseFloat($(this).find(".TitleNmae").css('line-height')));
                    console.log('row1',row1)
                    if (row1 === 2) {
                        $(this).addClass('Top3');
                        $selector.find('.ArticlePicList_ItemContent').addClass('Top6');
                    } else if (row1 === 1) {
                        $(this).addClass('Top4');
                    }

            if (row1 === 2) {
                v = $selector.find('.ArticlePicList_Item .ArticlePicList_ItemContent').addClass('Top5');
            }
                })
            })

            $selector.find('.up').on('click', function() {
                $selector.find('.ArticlePicList_Item:gt(2)').slideUp(300);
                $selector.find('.down').css('display', 'block');
                $(this).css('display', 'none');
            })

            $selector.find('.ArticlePicList_Item').each(function(e) {
                var row1 = Math.round($(this).find(".TitleNmae").height() / parseFloat($(this).find(".TitleNmae").css('line-height')));
                if (row1 === 2) {
                    $(this).addClass('Top3');
                     $selector.find('.ArticlePicList_ItemContent').addClass('Top6');
                } else if (row1 === 1) {
                    $(this).addClass('Top4');
                }

                
            if (row1 === 2) {
                v = $selector.find('.ArticlePicList_Item .ArticlePicList_ItemContent').addClass('Top5');
            }

            })

        }


        if (width > 1200) {
            if (width1 == "1180") {
                $selector.find('.blockCon23934').addClass('activeTop')
            } else if (width1 == "1340") {
                $selector.find('.blockCon23934').addClass('activeTop')
            }
        }

        var resizeTimer = null;
        $(window).resize(function() {
            if (resizeTimer)
                clearTimeout(resizeTimer);
            resizeTimer = setTimeout(function() {
                $selector.find('.ArticlePicList_Item:gt(2)').css('display', '');
                $selector.find('.blockCon23934').removeClass('activeTop')
                $selector.find('.up').css('display', '');
                $selector.find('.down').css('display', '');
                $selector.find('.ArticlePicList_Item').removeClass('Top1');
                $selector.find('.ArticlePicList_Item').removeClass('Top2')
                $selector.find('.ArticlePicList_Item').removeClass('Top3')
                $selector.find('.ArticlePicList_Item').removeClass('Top4')
                $selector.find('.ArticlePicList_Item .ArticlePicList_ItemContent').removeClass('Top5')
                $selector.find('.ArticlePicList_Item .ArticlePicList_ItemContent').removeClass('Top6')
                var width = $(window).width();
                var width1 = $selector.find('.blockCon23934').width();
                if (width < 510) {
                    $selector.find('.ArticlePicList_Item:gt(2)').css('display', 'none');
                    $selector.find('.down').on('click', function() {
                        $selector.find('.ArticlePicList_Item').slideDown(300);
                        $selector.find('.up').css('display', 'block');
                        $(this).css('display', 'none');

                        $selector.find('.ArticlePicList_Item').each(function(e) {
                            var row1 = Math.round($(this).find(".TitleNmae").height() / parseFloat($(this).find(".TitleNmae").css('line-height')));
                            console.log('row1',row1)
                            if (row1=== 2) {
                                $(this).addClass('Top3');
                                $selector.find('.ArticlePicList_ItemContent').addClass('Top6');
                            } else if (row1 === 1) {
                                $(this).addClass('Top4');
                            }
                            if (row1 === 2) {
                            v = $selector.find('.ArticlePicList_Item .ArticlePicList_ItemContent').addClass('Top5');
                        }
                        })
                    })

                    $selector.find('.up').on('click', function() {
                        $selector.find('.ArticlePicList_Item:gt(2)').slideUp(300);
                        $selector.find('.down').css('display', 'block');
                        $(this).css('display', 'none');
                    })

                    $selector.find('.ArticlePicList_Item').each(function(e) {
                        var row1 = Math.round($(this).find(".TitleNmae").height() / parseFloat($(this).find(".TitleNmae").css('line-height')));
                        if (row1 === 2) {
                            $(this).addClass('Top3');
                           $selector.find('.ArticlePicList_ItemContent').addClass('Top6');
                        } else if (row1 === 1) {
                            $(this).addClass('Top4');
                        }
                    })

                }

                if (width > 1200) {
                    if (width1 == "1180") {
                        $selector.find('.blockCon23934').addClass('activeTop')
                    } else if (width1 == "1340") {
                        $selector.find('.blockCon23934').addClass('activeTop')
                    }
                }
                $selector.find('.ArticlePicList_Item').each(function(e) {
                    var row = Math.round($(this).find(".TitleNmae").height() / parseFloat($(this).find(".TitleNmae").css('line-height')));
                    console.log('row',row)
                    if (row === 2) {
                        $(this).addClass('Top1');
                    } else if (row === 1) {
                        $(this).addClass('Top2');
                    }

                    if (row === 2) {
                       $selector.find('.ArticlePicList_Item .ArticlePicList_ItemContent').addClass('Top5');
                    }
                })



            }, 100);

        })

    }
})(window, jQuery);