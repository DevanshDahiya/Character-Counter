let inp = document.querySelector("input") ;
let span = document.querySelector("span") ;

inp.addEventListener("input" , function(){
    let left_char = 20 - inp.value.length ;
    span.textContent = left_char ;
    if(left_char < 0){
        span.style.color = "red";
    }
    else{
        span.style.color  ="black" ;
    }
});