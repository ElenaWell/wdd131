
/*
   POLE POSITION 2026
   THE RACE PAGE SCRIPT
*/

// 1. CIRCUIT DATA

const circuits = [
    {
        grandPrix: "Australian Grand Prix",
        circuit: "Albert Park Grand Prix Circuit",
        country: "Australia",
        region: "Oceania",
        length: "5.278 km",
        turns: 14,
        map: "circuit-australia-map.webp"
    },
    {
        grandPrix: "Chinese Grand Prix",
        circuit: "Shanghai International Circuit",
        country: "China",
        region: "Asia",
        length: "5.451 km",
        turns: 16,
        map: "circuit-china-map.webp"
    },
    {
        grandPrix: "Japanese Grand Prix",
        circuit: "Suzuka International Racing Course",
        country: "Japan",
        region: "Asia",
        length: "5.807 km",
        turns: 18,
        map: "circuit-japan-map.webp"
    },
    {
        grandPrix: "Miami Grand Prix",
        circuit: "Miami International Autodrome",
        country: "United States",
        region: "North America",
        length: "5.412 km",
        turns: 19,
        map: "circuit-miami-map.webp"
    },
    {
        grandPrix: "Canadian Grand Prix",
        circuit: "Circuit Gilles-Villeneuve",
        country: "Canada",
        region: "North America",
        length: "4.361 km",
        turns: 14,
        map: "circuit-canada-map.webp"
    },
    {
        grandPrix: "Monaco Grand Prix",
        circuit: "Circuit de Monaco",
        country: "Monaco",
        region: "Europe",
        length: "3.337 km",
        turns: 19,
        map: "circuit-monaco-map.webp"
    },
    {
        grandPrix: "Barcelona-Catalunya Grand Prix",
        circuit: "Circuit de Barcelona-Catalunya",
        country: "Spain",
        region: "Europe",
        length: "4.657 km",
        turns: 14,
        map: "circuit-spain-barcelona-map.webp"
    },
    {
        grandPrix: "Austrian Grand Prix",
        circuit: "Red Bull Ring",
        country: "Austria",
        region: "Europe",
        length: "4.318 km",
        turns: 10,
        map: "circuit-austria-map.webp"
    },
    {
        grandPrix: "British Grand Prix",
        circuit: "Silverstone Circuit",
        country: "United Kingdom",
        region: "Europe",
        length: "5.891 km",
        turns: 18,
        map: "circuit-great-britain-map.webp"
    },
    {
        grandPrix: "Belgian Grand Prix",
        circuit: "Circuit de Spa-Francorchamps",
        country: "Belgium",
        region: "Europe",
        length: "7.004 km",
        turns: 19,
        map: "circuit-belgium-map.webp"
    },
    {
        grandPrix: "Hungarian Grand Prix",
        circuit: "Hungaroring",
        country: "Hungary",
        region: "Europe",
        length: "4.381 km",
        turns: 14,
        map: "circuit-hungary-map.webp"
    },
    {
        grandPrix: "Dutch Grand Prix",
        circuit: "Circuit Zandvoort",
        country: "Netherlands",
        region: "Europe",
        length: "4.259 km",
        turns: 14,
        map: "circuit-netherlands-map.webp"
    },
    {
        grandPrix: "Italian Grand Prix",
        circuit: "Autodromo Nazionale Monza",
        country: "Italy",
        region: "Europe",
        length: "5.793 km",
        turns: 11,
        map: "circuit-italy-map.webp"
    },
    {
        grandPrix: "Spanish Grand Prix",
        circuit: "Madring",
        country: "Spain",
        region: "Europe",
        length: "5.474 km",
        turns: 22,
        map: "circuit-spain-madrid-map.webp"
    },
    {
        grandPrix: "Azerbaijan Grand Prix",
        circuit: "Baku City Circuit",
        country: "Azerbaijan",
        region: "Asia",
        length: "6.003 km",
        turns: 20,
        map: "circuit-azerbaijan-map.webp"
    },
    {
        grandPrix: "Singapore Grand Prix",
        circuit: "Marina Bay Street Circuit",
        country: "Singapore",
        region: "Asia",
        length: "4.940 km",
        turns: 19,
        map: "circuit-singapore-map.webp"
    },
    {
        grandPrix: "United States Grand Prix",
        circuit: "Circuit of The Americas",
        country: "United States",
        region: "North America",
        length: "5.513 km",
        turns: 20,
        map: "circuit-usa-map.webp"
    },
    {
        grandPrix: "Mexico City Grand Prix",
        circuit: "Autódromo Hermanos Rodríguez",
        country: "Mexico",
        region: "North America",
        length: "4.304 km",
        turns: 17,
        map: "circuit-mexico-map.webp"
    },
    {
        grandPrix: "São Paulo Grand Prix",
        circuit: "Autódromo José Carlos Pace",
        country: "Brazil",
        region: "South America",
        length: "4.309 km",
        turns: 15,
        map: "circuit-brazil-map.webp"
    },
    {
        grandPrix: "Las Vegas Grand Prix",
        circuit: "Las Vegas Strip Circuit",
        country: "United States",
        region: "North America",
        length: "6.201 km",
        turns: 17,
        map: "circuit-las-vegas-map.webp"
    },
    {
        grandPrix: "Qatar Grand Prix",
        circuit: "Lusail International Circuit",
        country: "Qatar",
        region: "Asia",
        length: "5.419 km",
        turns: 16,
        map: "circuit-qatar-map.webp"
    },
    {
        grandPrix: "Abu Dhabi Grand Prix",
        circuit: "Yas Marina Circuit",
        country: "United Arab Emirates",
        region: "Asia",
        length: "5.281 km",
        turns: 16,
        map: "circuit-abu-dhabi-map.webp"
    }
];


// 2. SELECT HTML ELEMENTS

const circuitGrid = document.querySelector("#circuit-grid");
const circuitSearch = document.querySelector("#circuit-search");
const continentFilter = document.querySelector("#continent-filter");
const circuitResults = document.querySelector("#circuit-results");
const noCircuits = document.querySelector("#no-circuits");


// 3. DISPLAY CIRCUIT CARDS

function displayCircuits(circuitList) {
    circuitGrid.innerHTML = "";

    circuitList.forEach((circuit, index) => {
        const card = document.createElement("article");
        card.className = "circuit-card";

        card.innerHTML = `
            <div class="circuit-map">
                <span class="circuit-round">
                    GP ${String(index + 1).padStart(2, "0")}
                </span>

                <img
                    src="images/${circuit.map}""
                    alt="Track layout of ${circuit.circuit}"
                    loading="lazy"
                    decoding="async">
            </div>

            <div class="circuit-info">
                <p class="circuit-region">
                    ${circuit.region} / ${circuit.country}
                </p>

                <h3>${circuit.grandPrix}</h3>

                <p class="circuit-name">
                    ${circuit.circuit}
                </p>

                <div class="circuit-details">
                    <div class="circuit-detail">
                        <span>Track Length</span>
                        <span>${circuit.length}</span>
                    </div>

                    <div class="circuit-detail">
                        <span>Number of Turns</span>
                        <span>${circuit.turns}</span>
                    </div>
                </div>
            </div>
        `;

        circuitGrid.appendChild(card);

        // Handle missing map images gracefully.
        const mapImage = card.querySelector(".circuit-map img");

        mapImage.addEventListener("error", () => {
            mapImage.remove();

            const placeholder = document.createElement("span");
            placeholder.className = "map-fallback";
            placeholder.textContent = "CIRCUIT MAP";

            card.querySelector(".circuit-map").appendChild(placeholder);
        });
    });

    // Update the results count.
    circuitResults.textContent =
        `Showing ${circuitList.length} of ${circuits.length} circuits.`;

    // Show or hide the no-results message.
    noCircuits.hidden = circuitList.length !== 0;
}


// 4. SEARCH AND FILTER CIRCUITS

function filterCircuits() {
    const searchTerm = circuitSearch.value.toLowerCase().trim();
    const selectedRegion = continentFilter.value;

    const filteredCircuits = circuits.filter(circuit => {
        const matchesSearch =
            circuit.grandPrix.toLowerCase().includes(searchTerm) ||
            circuit.circuit.toLowerCase().includes(searchTerm) ||
            circuit.country.toLowerCase().includes(searchTerm);

        const matchesRegion =
            selectedRegion === "all" ||
            circuit.region === selectedRegion;

        return matchesSearch && matchesRegion;
    });

    displayCircuits(filteredCircuits);
}


// 5. EVENT LISTENERS

circuitSearch.addEventListener("input", filterCircuits);

continentFilter.addEventListener("change", filterCircuits);


// 6. INITIALIZE THE DIRECTORY

displayCircuits(circuits);
