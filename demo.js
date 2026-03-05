(function (window, $, undefined) {
    var _block_namespaces_ = window._block_namespaces_ || (window._block_namespaces_ = {});
    var name = "newsDisplay";
    var newsDisplay = _block_namespaces_[name] || (_block_namespaces_[name] = {});
    $.extend(newsDisplay, {
        "init": init
    })

    function init(nodeObj) {
        if (!!!nodeObj) {
            return;
        }
     
         var $selector = $('div[data-settingid=' + nodeObj.settingId + ']');
           news('ArticlePicList_ItemContentInnerH5', 50);
        $(window).resize(function (){
        	news('ArticlePicList_ItemContentInnerH5', 50);
        })
          //获取承载新闻盒子宽度
           var activesWidth=$selector.find(".newsDisplay .actives").width();
            var newsLength=$selector.find(".newsDisplay .ArticlePicList_Item").length;  //获取新闻列表数量
           //监听鼠标滑轮
           var doScroll =true;
           var sum =0; //位移量
           var long=0; //位移长度
         
        //初始化页面数据
        //超出省略号处理
        function subString(str, len, hasDot) {
            var newLength = 0;
            var newStr = "";
            var chineseRegex = /[^\x00-\xff]/g;
            var singleChar = "";
            var strLength = str.replace(chineseRegex, "**").length;
            for (var i = 0; i < strLength; i++) {
                singleChar = str.charAt(i).toString();
                if (singleChar.match(chineseRegex) != null) {
                    newLength += 2;
                }
                else {
                    newLength++;
                }
                if (newLength > len) {
                    break;
                }
                newStr += singleChar;
            }

            // if (hasDot && strLength > len) {
            //     newStr += "...";
            // }
            return str;
        }
        //去空白处理
function middleTrim(str)
{
    var repStr="";
    for(var i=0;i<str.length;i++)
    {
        if(str.substring(i,i+1)!=" ")
           repStr=repStr+str.substring(i,i+1);
        else
        {
            if(repStr.substring(repStr.length-1,repStr.length)!=" ")
            {
                repStr=repStr+" ";
            }
        }
    }
    return repStr;
}
       function news(cname, wordlength){
         $('.ArticlePicList_ItemContentInnerH5').each(function(){
             var _this=this
 //设置显示获取字符串的字数  这个根绝要求 看需要大概显示几行
    var maxwidth=30;  
             var txt=$(this).children("a").text()
    if(middleTrim(txt).length>maxwidth){
        $(_this).children("a").html(subString(middleTrim(txt),30,true));
    }
});
           $('.articleList-summary').each(function(){
             var _this=this
 //设置显示获取字符串的字数  这个根绝要求 看需要大概显示几行
    var maxwidth=80;  
             var txt=$(this).text()
    if(middleTrim(txt).length>maxwidth){
        $(_this).html(subString(middleTrim(txt),80,true));
    }
});

           $selector.find(".newsDisplay .ArticlePicList_Item .budge").hover(function(){
              $selector.find(".newsDisplay .conglobate").removeClass("conglobateBG")
           $(this).siblings(".conglobate").addClass("conglobateBG");
            
           })
            $selector.find(".newsDisplay .ArticlePicList_Item .budge .ArticlePicList_ItemContentInnerH5 a").hover(function(){
               $(this).addClass("Hovers");
           },function(){
              $(this).removeClass("Hovers");
            })
           //获取左边图片高度
           var imgHeigth=$selector.find(".newsDisplay .outbox .rightPic img").height();
           $selector.find(".newsDisplay .outbox .rightPic .txts").css("height",imgHeigth)
           $selector.find(".newsDisplay .leftText").hover(function(){
//悬浮阻止页面滑动
           if($(window).width()>1200){
          document.onmousewheel = function(e){
 return false
}
           }
           },function(){
             document.onmousewheel = function(e){
 return true
}
           })
           //获取承载新闻盒子宽度
           var activesWidth=$selector.find(".newsDisplay .actives").width();
            var newsLength=$selector.find(".newsDisplay .ArticlePicList_Item").length;  //获取新闻列表数量
            var n = 1;
            $selector.find(".newsDisplay .overfowH")[0].addEventListener('mousewheel',function(e){
                if(doScroll &&e.wheelDelta<0 && newsLength-sum>3 && $(window).width()>1200){
                    if((newsLength - n) >= 3){
                        n++
                        e.preventDefault();
                        doScroll =false;
                        sum++;
                        long=-sum*190;
                        $selector.find(".newsDisplay .ArticlePicList_Item").children(".budge").eq(sum-1).animate({left:700+'px'},100)
                        $selector.find(".newsDisplay .actives").animate({marginTop:long+'px'})
                        $selector.find(".newsDisplay .ArticlePicList_Item").children(".budge").eq(sum+2).animate({left:0+'px'},function(){doScroll =true;})
                    }
                }
                if(doScroll &&e.wheelDelta>0 && sum>0 && $(window).width()>1200){
                    if(n != 1){
                        n--
                        e.preventDefault();
                        doScroll =false;
                        sum--;
                        long=-sum*190;
                        $selector.find(".newsDisplay .ArticlePicList_Item").children(".budge").eq(sum+3).animate({left:700+'px'},100) ;
                        $selector.find(".newsDisplay .actives").animate({marginTop:long+'px'});
                        $selector.find(".newsDisplay .ArticlePicList_Item").children(".budge").eq(sum).animate({left:0+'px'},function(){doScroll =true;}) 
                    }
                }
            })
           //////////////////////
       }
       
        
    }
    })(window, jQuery);