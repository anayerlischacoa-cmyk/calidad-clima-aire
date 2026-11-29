const LOCATIONS = {
    caracas: {
        name: "Caracas",
        coords: "10.4806° N, 66.9036° O",
        aqi: 38,
        status: "Bueno",
        statusClass: "good",
        temp: "26 °C",
        wind: "14 km/h · E",
        pm25: "9.2 µg/m³",
        humidity: "68%",
        note: "Aire con ventilación moderada y visibilidad despejada."
    },
    ocumare: {
        name: "Ocumare del Tuy",
        coords: "10.1167° N, 66.7667° O",
        aqi: 44,
        status: "Bueno",
        statusClass: "good",
        temp: "29 °C",
        wind: "11 km/h · NE",
        pm25: "10.6 µg/m³",
        humidity: "74%",
        note: "Condiciones estables en el valle con brisa ligera."
    },
    maracaibo: {
        name: "Maracaibo",
        coords: "10.6427° N, 71.6125° O",
        aqi: 56,
        status: "Moderado",
        statusClass: "moderate",
        temp: "33 °C",
        wind: "19 km/h · ENE",
        pm25: "14.1 µg/m³",
        humidity: "72%",
        note: "Brisa constante y sensación térmica cálida."
    }
};

const LAYERS = {
    aqi: {
        label: "Capa activa: Calidad del aire",
        describe: (loc) => `${loc.name}: Índice AQI ${loc.aqi} (${loc.status}). ${loc.note}`
    },
    wind: {
        label: "Capa activa: Viento",
        describe: (loc) => `${loc.name}: Viento registrado de ${loc.wind}. ${loc.note}`
    },
    temp: {
        label: "Capa activa: Temperatura",
        describe: (loc) => `${loc.name}: Temperatura ambiente de ${loc.temp} con humedad de ${loc.humidity}.`
    },
    rain: {
        label: "Capa activa: Lluvia",
        describe: (loc) => `${loc.name}: Humedad relativa de ${loc.humidity}; seguimiento de nubosidad y precipitaciones.`
    }
};

const citySelect = document.getElementById("city-select");
const cityFilter = document.getElementById("city-filter");
const layerButtons = document.querySelectorAll(".layer-btn");

let currentCityKey = citySelect ? citySelect.value : "caracas";
let currentLayerKey = "aqi";

function renderDashboard() {
    const loc = LOCATIONS[currentCityKey];
    const layer = LAYERS[currentLayerKey];
    if (!loc || !layer) return;

    const titleEl = document.getElementById("location-title");
    const coordsEl = document.getElementById("coords-label");
    const layerLabelEl = document.getElementById("active-layer-label");
    const summaryEl = document.getElementById("layer-summary");
    const aqiValEl = document.getElementById("aqi-value");
    const aqiStatusEl = document.getElementById("aqi-status");
    const tempEl = document.getElementById("metric-temp");
    const windEl = document.getElementById("metric-wind");
    const pm25El = document.getElementById("metric-pm25");
    const humidityEl = document.getElementById("metric-humidity");

    if (titleEl) titleEl.textContent = loc.name;
    if (coordsEl) coordsEl.textContent = loc.coords;
    if (layerLabelEl) layerLabelEl.textContent = layer.label;
    if (summaryEl) summaryEl.textContent = layer.describe(loc);
    if (aqiValEl) aqiValEl.textContent = String(loc.aqi);
    if (aqiStatusEl) {
        aqiStatusEl.textContent = loc.status;
        aqiStatusEl.className = `status-badge ${loc.statusClass}`;
    }
    if (tempEl) tempEl.textContent = loc.temp;
    if (windEl) windEl.textContent = loc.wind;
    if (pm25El) pm25El.textContent = loc.pm25;
    if (humidityEl) humidityEl.textContent = loc.humidity;
}

if (citySelect) {
    citySelect.addEventListener("change", (event) => {
        currentCityKey = event.target.value;
        renderDashboard();
    });
}

if (cityFilter && citySelect) {
    cityFilter.addEventListener("input", (event) => {
        const query = event.target.value.trim().toLowerCase();
        const matchKey = Object.keys(LOCATIONS).find((key) =>
            LOCATIONS[key].name.toLowerCase().includes(query)
        );
        if (matchKey) {
            currentCityKey = matchKey;
            citySelect.value = matchKey;
            renderDashboard();
        }
    });
}

layerButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        layerButtons.forEach((item) => item.classList.remove("active"));
        btn.classList.add("active");
        currentLayerKey = btn.dataset.layer || "aqi";
        renderDashboard();
    });
});

renderDashboard();
const FORECAST_DATA = {
    caracas: {
        zone: "Zona: Caracas",
        pm25: "9.2 µg/m³",
        pm10: "18.4 µg/m³",
        o3: "41 ppb",
        no2: "12 ppb",
        slots: [
            { label: "Mañana (08:00)", detail: "22 °C · AQI 34 (Bueno)" },
            { label: "Tarde (14:00)", detail: "28 °C · AQI 42 (Bueno)" },
            { label: "Noche (20:00)", detail: "23 °C · AQI 36 (Bueno)" }
        ]
    },
    ocumare: {
        zone: "Zona: Ocumare del Tuy",
        pm25: "10.6 µg/m³",
        pm10: "21.0 µg/m³",
        o3: "38 ppb",
        no2: "10 ppb",
        slots: [
            { label: "Mañana (08:00)", detail: "24 °C · AQI 39 (Bueno)" },
            { label: "Tarde (14:00)", detail: "31 °C · AQI 46 (Bueno)" },
            { label: "Noche (20:00)", detail: "25 °C · AQI 41 (Bueno)" }
        ]
    },
    maracaibo: {
        zone: "Zona: Maracaibo",
        pm25: "14.1 µg/m³",
        pm10: "27.5 µg/m³",
        o3: "49 ppb",
        no2: "16 ppb",
        slots: [
            { label: "Mañana (08:00)", detail: "28 °C · AQI 48 (Bueno)" },
            { label: "Tarde (14:00)", detail: "35 °C · AQI 58 (Moderado)" },
            { label: "Noche (20:00)", detail: "30 °C · AQI 52 (Moderado)" }
        ]
    }
};

const forecastSelect = document.getElementById("forecast-city-select");

function renderForecast() {
    if (!forecastSelect) return;
    const data = FORECAST_DATA[forecastSelect.value] || FORECAST_DATA.caracas;

    const zonePill = document.getElementById("forecast-zone-pill");
    const pm25El = document.getElementById("pollutant-pm25");
    const pm10El = document.getElementById("pollutant-pm10");
    const o3El = document.getElementById("pollutant-o3");
    const no2El = document.getElementById("pollutant-no2");
    const slotsList = document.getElementById("forecast-slots");

    if (zonePill) zonePill.textContent = data.zone;
    if (pm25El) pm25El.textContent = data.pm25;
    if (pm10El) pm10El.textContent = data.pm10;
    if (o3El) o3El.textContent = data.o3;
    if (no2El) no2El.textContent = data.no2;

    if (slotsList) {
        slotsList.innerHTML = data.slots
            .map(
                (slot) =>
                    `<li><span>${slot.label}</span><strong>${slot.detail}</strong></li>`
            )
            .join("");
    }
}

if (forecastSelect) {
    forecastSelect.addEventListener("change", renderForecast);
    renderForecast();
}

const locationsSearch = document.getElementById("locations-search");
const savedLocationsList = document.getElementById("saved-locations-list");

const SAVED_ZONES = [
    { title: "Caracas", region: "Valle Central", summary: "AQI 38 · 26 °C" },
    { title: "Ocumare del Tuy", region: "Miranda", summary: "AQI 44 · 29 °C" },
    { title: "Maracaibo", region: "Zulia", summary: "AQI 56 · 33 °C" }
];

function renderSavedLocations(filterText = "") {
    if (!savedLocationsList) return;
    const term = filterText.trim().toLowerCase();
    const filtered = SAVED_ZONES.filter(
        (item) =>
            item.title.toLowerCase().includes(term) ||
            item.region.toLowerCase().includes(term)
    );

    savedLocationsList.innerHTML =
        filtered
            .map(
                (item) =>
                    `<li><span><strong>${item.title}</strong> · ${item.region}</span><strong>${item.summary}</strong></li>`
            )
            .join("") || `<li><span>Sin coincidencias para "${filterText}"</span><strong>—</strong></li>`;
}

if (locationsSearch && savedLocationsList) {
    locationsSearch.addEventListener("input", (event) => {
        renderSavedLocations(event.target.value);
    });
    renderSavedLocations();
}
