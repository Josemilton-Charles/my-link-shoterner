//api key: 40c8000b10864c4bb1540153159b35ea

const REBRANDLY_ENDPOINT = "https://api.rebrandly.com/v1/links";
const API_KEY = "40c8000b10864c4bb1540153159b35ea";


export async function encurtaLink(destination, domain = "rebrand.ly"){
const response = await fetch(REBRANDLY_ENDPOINT, {
    method: "POST",
    headers: {
        "Content-Type": "application/json",
        "apikey": API_KEY
    },
    body: JSON.stringify({
        destination,
        domain: {fullName: domain}
    })
});

const data = await response.json();

if(!response.ok || !data.shortUrl){
        throw new Error(data.message || "Não foi possível encurtar o encurta o Link.");
    } return data;
}
