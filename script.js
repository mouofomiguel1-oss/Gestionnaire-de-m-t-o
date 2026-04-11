//declaration de la clé API et du bouton de recherche et du champ de saisie de la ville
const apiKey = "902d0adc93442d890020f572cc93ca84";
const searchBtn = document.querySelector("#searchBtn");
const cityInput = document.querySelector("#villes");
//addEventListener permet de gerer les événements et eviter les problèmes de chargement de la page
searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();
    if (city === "") {
        alert("Veuillez entrer une ville.");
        return;
    }

    meteo(city);
});
//fonction pour récupérer les données météorologiques de la ville saisie
function meteo(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=fr`;
//fetch permet de faire une requete HTTP et recupere les données de l'API
    fetch(url)
        
        .then(response => {
            if (!response.ok) {
                throw new Error("Erreur : " + response.status);
            }
            return response.json();
        })
        //une fois les données récupérées, on les affiche et on appelle la fonction de prévision
        .then(data => {
            console.log(data);
            afficherMeteo(data);
        })
        .then(() => {
            prevision(city);
        })
        .catch(error => {
            console.error(error);
            //gestion des erreurs pour les villes introuvables ou les problèmes de réseau
            if(error.message.includes("404"))
            {
                alert("Ville introuvable. Veuillez vérifier l'orthographe et réessayer.");
            }
            else
            {
              alert("Réseau indisponible.")
            }
           // alert(error.message);
        });
}

//fonction pour afficher les données météorologiques de la ville
function afficherMeteo(data) {
   
    document.querySelector("img").src = `https://openweathermap.org/img/wn/${data.weather[0].icon}.png`;
    document.querySelector("#ville").textContent = data.name;
    document.querySelector("#deg").textContent = data.main.temp + "°C";
    document.querySelector("#desc").textContent = data.weather[0].description;
}

//fonction pour afficher les prévisions météorologiques des 4 prochains jours
function afficherPrevisions(data) {
    const jours = document.querySelectorAll(".jour");

    // on prend une prévision toutes les 24h (8 * 3h)
    for (let i = 0; i < 4; i++) {
        const index = i * 8;
        const jourData = data.list[index];

        const temp = jourData.main.temp;
        const meteo = jourData.weather[0].main;
        
        const bloc = jours[i];

        bloc.querySelector(".deg").textContent = temp + "°C";
        //bloc.querySelector(".img").src = getIcon(meteo);a
        bloc.querySelector("img").src = `https://openweathermap.org/img/wn/${jourData.weather[0].icon}.png`;
        bloc.querySelector(".jr").textContent = getDayName(jourData.dt_txt);
    }
}
//recuperation des previsions de la ville concernant les 4 prochains jours
function prevision(city) {
    const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric&lang=fr`;

    fetch(url)
        .then(res => res.json())
        .then(data => {
            afficherPrevisions(data);
        })
        .catch(err => console.error(err));
}

//convertion d'une date en jour de la semaine
function getDayName(dateString) {
var tabJours = new Array("Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi");
var date = new Date(dateString);
return tabJours[date.getDay()+1];
}