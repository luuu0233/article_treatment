var html=$('.title').html()
if(!$.trim(html)){
    $('.title').css('margin-bottom','0');
}else{
    $('.title').css('margin-bottom','20px')
}