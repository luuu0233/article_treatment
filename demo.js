(function (window, $, undefined) {
    var _block_namespaces_ = window._block_namespaces_ || (window._block_namespaces_ = {});
    var name = "blockCon3746";
    var blockCon3746 = _block_namespaces_[name] || (_block_namespaces_[name] = {});
    $.extend(blockCon3746, {
        "init": init
    });

    function init(nodeObj) {
        if (!!!nodeObj) {
            return;
        }

        var $selector = $('div[data-settingid=' + nodeObj.settingId + ']');
        news('ArticlePicList_ItemContentInnerH5', 50);
        $(window).resize(function () {
            news('ArticlePicList_ItemContentInnerH5', 50);
        });
        var activesWidth = $selector.find(".blockCon3746 .actives").width();
        var newsLength = $selector.find(".blockCon3746 .ArticlePicList_Item").length;
        var doScroll = true;
        var sum = 0;
        var long = 0;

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
                } else {
                    newLength++;
                }
                if (newLength > len) {
                    break;
                }
                newStr += singleChar;
            }
            return str;
        }

        function middleTrim(str) {
            var repStr = "";
            for (var i = 0; i < str.length; i++) {
                if (str.substring(i, i + 1) != " ") {
                    repStr = repStr + str.substring(i, i + 1);
                } else {
                    if (repStr.substring(repStr.length - 1, repStr.length) != " ") {
                        repStr = repStr + " ";
                    }
                }
            }
            return repStr;
        }

        function news(cname, wordlength) {
            $selector.find('.ArticlePicList_ItemContentInnerH5').each(function () {
                var _this = this;
                var maxwidth = 30;
                var txt = $(this).children("a").text();
                if (middleTrim(txt).length > maxwidth) {
                    $(_this).children("a").html(subString(middleTrim(txt), 30, true));
                }
            });
            $selector.find('.articleList-summary').each(function () {
                var _this = this;
                var maxwidth = 80;
                var txt = $(this).text();
                if (middleTrim(txt).length > maxwidth) {
                    $(_this).html(subString(middleTrim(txt), 80, true));
                }
            });

            $selector.find(".blockCon3746 .ArticlePicList_Item .budge").hover(function () {
                $selector.find(".blockCon3746 .conglobate").removeClass("conglobateBG");
                $(this).siblings(".conglobate").addClass("conglobateBG");
            });
            $selector.find(".blockCon3746 .ArticlePicList_Item .budge .ArticlePicList_ItemContentInnerH5 a").hover(function () {
                $(this).addClass("Hovers");
            }, function () {
                $(this).removeClass("Hovers");
            });
            var imgHeigth = $selector.find(".blockCon3746 .outbox .rightPic img").height();
            $selector.find(".blockCon3746 .outbox .rightPic .txts").css("height", imgHeigth);
            $selector.find(".blockCon3746 .leftText").hover(function () {
                if ($(window).width() > 1200) {
                    document.onmousewheel = function (e) {
                        return false;
                    };
                }
            }, function () {
                document.onmousewheel = function (e) {
                    return true;
                };
            });
            var activesWidth = $selector.find(".blockCon3746 .actives").width();
            var newsLength = $selector.find(".blockCon3746 .ArticlePicList_Item").length;
            var n = 1;
            $selector.find(".blockCon3746 .overfowH")[0].addEventListener('mousewheel', function (e) {
                var scrollWidth = $selector.find(".blockCon3746 .overfowH").width() || $selector.find(".blockCon3746 .actives").width();
                if (doScroll && e.wheelDelta < 0 && newsLength - sum > 3 && $(window).width() > 1200) {
                    if ((newsLength - n) >= 3) {
                        n++;
                        e.preventDefault();
                        doScroll = false;
                        sum++;
                        long = -sum * 190;
                        $selector.find(".blockCon3746 .ArticlePicList_Item").children(".budge").eq(sum - 1).animate({ left: scrollWidth + 'px' }, 100);
                        $selector.find(".blockCon3746 .actives").animate({ marginTop: long + 'px' });
                        $selector.find(".blockCon3746 .ArticlePicList_Item").children(".budge").eq(sum + 2).animate({ left: 0 + 'px' }, function () { doScroll = true; });
                    }
                }
                if (doScroll && e.wheelDelta > 0 && sum > 0 && $(window).width() > 1200) {
                    if (n != 1) {
                        n--;
                        e.preventDefault();
                        doScroll = false;
                        sum--;
                        long = -sum * 190;
                        $selector.find(".blockCon3746 .ArticlePicList_Item").children(".budge").eq(sum + 3).animate({ left: scrollWidth + 'px' }, 100);
                        $selector.find(".blockCon3746 .actives").animate({ marginTop: long + 'px' });
                        $selector.find(".blockCon3746 .ArticlePicList_Item").children(".budge").eq(sum).animate({ left: 0 + 'px' }, function () { doScroll = true; });
                    }
                }
            });
        }
    }
})(window, jQuery);
