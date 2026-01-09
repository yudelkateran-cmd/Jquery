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
        //Efectos Fading: Manipular la opacidad de los elementos
        //fadeOut:desvanecer
        $("#btnFadeOut").click(
            function(){
                $("#targetBox").fadeOut(1000);//se desvanecera en un segundo
            }
        )
        //FadeIn: aparecer el elemento opacidad desde 0 hasta 100
        $("#btnFadeIn").click(
            function(){
                $("#targetBox").fadeIn(1000)
            }
        );
        //Efectos de Sliding: manipular la altura del elemento (height)
        //slideUp: reduce gradualmente la altura hasta llegar a 0
        $("#btnSlideUp").click(
            function(){
                $("#targetBox").slideUp();
            }   
            );
         $("#btnSlideDown").click(
            function(){
                $("#targetBox").slideDown();
            }   
            );
            //Efecto toggle: cambia automaticamente entre slideUp y slideDown
         $("#btnToggle").click(
            function(){
                $("#targetBox").slideToggle();
            }   
            );   

    }
)

