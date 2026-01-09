$(document).ready(
    function(){
        //Efectos básicos: manipular el display, width,height,ocpacity
        $("#btnHide").click(
            function(){
                $("#targetBox").hide(1000);
            }
        );
        $("#btnShow").click(
            function(){
                $("#targetBox").show("slow")
            }
        );
    }
)