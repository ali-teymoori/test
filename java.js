$('.inp').val("")
$('h2').text("")
$('.fs').val("")
$('.Br').val("")
$('.btn').click(function(){
input=$('.inp').val()
selector=$('.select').val()
font=$('.fs').val()+selector
border=$('.Br').val()+selector
col=$('.cl').val()

$('h2').text(input)
$('h2').css({
    borderRadius:border,
    fontSize:font,
    color:col,
   
})
$('.container').css({
    hight:font,
})
})
