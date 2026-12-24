import { encurtaLink } from "./api.js";

export async function encurtarUrl(){
    const inputUrl = document.getElementById("input-url-text");
    const url = inputUrl.value.trim();
    // validar se o link existe
    if(!url){
        alert("Adicione uma URL por favor!");
        inputUrl.focus();
        return;
    }

    try{
        const data = await encurtaLink(url);
        console.log(data);
        inputUrl.value = data.shortUrl;
    } catch(error){
        console.error("Erro na Requisição: ", error);
        alert(error.message || "Erro de rede ao tentar encurtar o link.");
        }
    }

async function copiar(){
        let copiaInputUrl = document.getElementById("input-url-text");
        let urlCurta = copiaInputUrl?.value.trim();

        if(!urlCurta){
            alert("Não há URL para copiar.");
            return;
        }

        copiaInputUrl.focus();
        copiaInputUrl.select();
        //copiaInputUrl.setSelectionRange(0, 99999);
    try{
        await navigator.clipboard.writeText(urlCurta);
        alert(`URL copiada: ${urlCurta}`);
    }catch (error){
        console.error("Erro ao copiar: ", error)
        alert("Não foi possível copiar automaticamente. Copie com Ctrl+C.")
    }
}
    const botao = document.getElementById("btn-encurtar");
    botao?.addEventListener("click", encurtarUrl);

    const botaoC = document.getElementById("btn-copiar");
    botaoC?.addEventListener("click", copiar);