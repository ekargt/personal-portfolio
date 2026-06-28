let themeButton=document.getElementById("light-mode-button");
let lightMode=false;

themeButton.onclick=function (){
    if(!lightMode){
        document.body.classList.toggle("light-mode")
        themeButton.innerHTML="Dark Theme";
        themeButton.style.color="#0F172A";
        lightMode=true
    }
    else{
        document.body.classList.toggle("light-mode")
        themeButton.innerHTML="Light Theme";
        themeButton.style.color="#FAFAFA";
        lightMode=false
    }
}


