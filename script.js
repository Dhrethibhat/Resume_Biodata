
$(document).ready(function() {

    $("nav a").hover(
        function() {
            $(this).css("text-decoration", "underline");
        },
        function() {
            $(this).css("text-decoration", "none");
        }
    );

    $(".btn").click(function() {
        alert("Welcome to my Resume!");
    });

});
