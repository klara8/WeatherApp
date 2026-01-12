const pocasiForm = document.querySelector(".pocasiForm");
const mestoInput = document.querySelector(".mestoInput");
const geolocForm = document.querySelector(".geolocForm");
const kartaAktualniPocasi = document.querySelector(".kartaAktualniPocasi");
const apiKey = "4adb2b9243b44680244d384a66818b12";
const lang = "cz";

pocasiForm.addEventListener("submit", async event => {

    event.preventDefault();

    const mesto = mestoInput.value;

    if (mesto) {
        try {
            const pocasiData = await getPocasiData(mesto);
            zobrazPocasiInfo(pocasiData);
        }
        catch (error) {
            console.error(error);
            zobrazError(error);
        }
    }
    else {
        zobrazError("Prosím vyhledejte město");
    }

});

async function getPocasiData(mesto) {
    const apiURL = `https://api.openweathermap.org/data/2.5/weather?q=${mesto}&appid=${apiKey}&lang=${lang}`;

    const response = await fetch(apiURL);


    if (!response.ok) {
        throw new Error("Nepodařilo se získat data o počasí")
    }


    return await response.json();
}

function zobrazPocasiInfo(data) {

    const { name: mesto,
        main: { temp, humidity },
        weather: [{ description, id }] } = data;

    kartaAktualniPocasi.textContent = "";
    kartaAktualniPocasi.style.display = "flex";

    const mestoNazev = document.createElement("h1");
    const teplota = document.createElement("p");
    const vlhkost = document.createElement("p");
    const popisPocasi = document.createElement("p");
    const obrazekPocasi = document.createElement("p");

    mestoNazev.textContent = mesto;
    teplota.textContent = `${(temp - 273.15).toFixed(1)}°C`;
    vlhkost.textContent = `Vlhkost: ${humidity}%`;
    popisPocasi.textContent = description;
    obrazekPocasi.textContent = zobrazObrazekPocasi(id);

    mestoNazev.classList.add("mestoNazev");
    teplota.classList.add("teplota");
    vlhkost.classList.add("vlhkost");
    popisPocasi.classList.add("popisPocasi");
    obrazekPocasi.classList.add("obrazekPocasi");

    kartaAktualniPocasi.appendChild(mestoNazev);
    kartaAktualniPocasi.appendChild(teplota);
    kartaAktualniPocasi.appendChild(vlhkost);
    kartaAktualniPocasi.appendChild(popisPocasi);
    kartaAktualniPocasi.appendChild(obrazekPocasi);

}


function zobrazObrazekPocasi(pocasiID) {

    switch (true) {
        case (pocasiID >= 200 && pocasiID < 300):
            return "⛈️";
        case (pocasiID >= 300 && pocasiID < 400):
            return "🌧️";
        case (pocasiID >= 500 && pocasiID < 600):
            return "🌧️";
        case (pocasiID >= 600 && pocasiID < 700):
            return "🌨️";
        case (pocasiID >= 700 && pocasiID < 800):
            return "🌫️";
        case (pocasiID === 800):
            return "☀️";
        case (pocasiID >= 801 && pocasiID < 810):
            return "☁️";
        default: "？";
    }
}

function zobrazError(zprava) {
    const errorText = document.createElement("p");
    errorText.textContent = zprava;
    errorText.classList.add("errorText");

    kartaAktualniPocasi.textContent = "";
    kartaAktualniPocasi.style.display = "flex";
    kartaAktualniPocasi.appendChild(errorText);
}
















geolocForm.addEventListener("submit", async event => {

    event.preventDefault();

    mestoInput.value = "";

    getPolohu(async (lat, lon) => {
        try {
            const pocasiData = await getPocasiDataGeoloc(lat, lon);
            zobrazPocasiInfo(pocasiData);
        } catch (error) {
            console.error(error);
            zobrazError(error);
        }
    });

});



function getPolohu(callback) {
    navigator.geolocation.getCurrentPosition((position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;
        callback(lat, lon);
    });

}




async function getPocasiDataGeoloc(lat, lon) {
    const apiURL = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}`;

    const response = await fetch(apiURL);


    if (!response.ok) {
        throw new Error("Nepodařilo se získat data o počasí")
    }


    return await response.json();
}
