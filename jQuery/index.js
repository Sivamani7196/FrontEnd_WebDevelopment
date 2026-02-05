// $("h1").addClass("big-title");
// $("h1").text("Ashok");

// $("button").text("you are  not clicking me");
// $("button").html("<a href='https://www.google.com'>Google</a>");



$(document).keypress(function(event){
    $("h1").text(event.key);
});

// $("h1").on("mouseover" , function(){
//     $("h1").css("color" , "purple");
// });

// $("h1").on("click" , function(){
//     $("h1").css("color" , "purple");
// });

$("h1").on("click" , function(){
    $("h1").toggle();
});

$("button").on("click",function(){
    $("h1").slideUp().slideDown().animate({
        opacity:0.5
    })
});

