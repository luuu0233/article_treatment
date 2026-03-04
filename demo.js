(function (window, $, undefined) {
    var _block_namespaces_ = window._block_namespaces_ || (window._block_namespaces_ = {});
    var name = "app17464";
    var app17464 = _block_namespaces_[name] || (_block_namespaces_[name] = {});
    $.extend(app17464, {
    "init": init
    })
    
    function init(nodeObj) {
    if (!!!nodeObj) {
        return;
    }
    var $selector = $('div[data-settingid=' + nodeObj.settingId + ']');
    $selector.find('style[styleDefault-block]').remove();//初始化移除默认样式
    function go(){
        if($('body').width() <= 450){
            if($selector.find('.slick').children().length <= 0){
                //克隆节点
                var $cloneDiv = $selector.find('.text3').clone(false);
                //追加节点
                $selector.find('.slick').append($cloneDiv);
                $selector.find('.text3:eq(0)').css('display','none');
                $selector.find('.app17464').css('padding-bottom','30px');
                $selector.find('.slick .text3').slick({        
                    dots: true, // 显示圆点指示器
                    infinite: true, //无限循环滚动
                    arrows: false
                });
                $selector.find('.slick-slide').css('height','auto');
            }
        }else{
            $selector.find('.text3').css('display','flex');
            $selector.find('.slick').empty();
            $selector.find('.app17464').css('padding-bottom','0px');
        }
        if($selector.find('.pagination').length > 0){
            $selector.find('.text3').css('display','flex');
            $selector.find('.slick').empty();
            $selector.find('.app17464').css('padding-bottom','0px');
            if($('body').width() <= 450){
                $selector.find('.app17464 .ArticlePicList_Item').width('100%');
            }else{
                $selector.find('.app17464 .ArticlePicList_Item').width('calc(100% / 3 - 20px)');
            }
        }
    }
    go();
    $(window).on('resize',function(){
        go();
    })
    }
})(window, jQuery);