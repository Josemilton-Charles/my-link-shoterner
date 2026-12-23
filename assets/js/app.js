function encurtarUrl(){
    // validar se o link existe
    let url = document.getElementById("input-url-text").ariaValueMax;
    if(!url){
        alert("Adiciona uma URL por favor!");
        return;
    }
}