// POLE POSITION 2026
// THE GRID JAVASCRIPT


// 2026 team and driver directory
// Roster based on the FIA 2026 Qatar GP entry list.

const teams = [
    {
        name: "McLaren",
        image: "team-mclaren.webp",
        accent: "#FF8000",
        drivers: [
            {
                name: "Lando Norris",
                number: 1,
                nationality: "United Kingdom",
                image: "driver-lando-norris.webp"
            },
            {
                name: "Oscar Piastri",
                number: 81,
                nationality: "Australia",
                image: "driver-oscar-piastri.webp"
            }
        ]
    },
    {
        name: "Mercedes",
        image: "team-mercedes.webp",
        accent: "#00A19C",
        drivers: [
            {
                name: "George Russell",
                number: 63,
                nationality: "United Kingdom",
                image: "driver-george-russell.webp"
            },
            {
                name: "Kimi Antonelli",
                number: 12,
                nationality: "Italy",
                image: "driver-kimi-antonelli.webp"
            }
        ]
    },
    {
        name: "Red Bull Racing",
        image: "team-red-bull.webp",
        accent: "#3671C6",
        drivers: [
            {
                name: "Max Verstappen",
                number: 3,
                nationality: "Netherlands",
                image: "driver-max-verstappen.webp"
            },
            {
                name: "Isack Hadjar",
                number: 6,
                nationality: "France",
                image: "driver-isack-hadjar.webp"
            }
        ]
    },
    {
        name: "Ferrari",
        image: "team-ferrari.webp",
        accent: "#E8002D",
        drivers: [
            {
                name: "Charles Leclerc",
                number: 16,
                nationality: "Monaco",
                image: "driver-charles-leclerc.webp"
            },
            {
                name: "Lewis Hamilton",
                number: 44,
                nationality: "United Kingdom",
                image: "driver-lewis-hamilton.webp"
            }
        ]
    },
    {
        name: "Williams",
        image: "team-williams.webp",
        accent: "#1868DB",
        drivers: [
            {
                name: "Alexander Albon",
                number: 23,
                nationality: "Thailand",
                image: "driver-alexander-albon.webp"
            },
            {
                name: "Carlos Sainz",
                number: 55,
                nationality: "Spain",
                image: "driver-carlos-sainz.webp"
            }
        ]
    },
    {
        name: "Racing Bulls",
        image: "team-racing-bulls.webp",
        accent: "#6692FF",
        drivers: [
            {
                name: "Liam Lawson",
                number: 30,
                nationality: "New Zealand",
                image: "driver-liam-lawson.webp"
            },
            {
                name: "Arvid Lindblad",
                number: 41,
                nationality: "United Kingdom",
                image: "driver-arvid-lindblad.webp"
            }
        ]
    },
    {
        name: "Aston Martin",
        image: "team-aston-martin.webp",
        accent: "#00665E",
        drivers: [
            {
                name: "Fernando Alonso",
                number: 14,
                nationality: "Spain",
                image: "driver-fernando-alonso.webp"
            },
            {
                name: "Lance Stroll",
                number: 18,
                nationality: "Canada",
                image: "driver-lance-stroll.webp"
            }
        ]
    },
    {
        name: "Haas",
        image: "team-haas.webp",
        accent: "#D40000",
        drivers: [
            {
                name: "Rafael Câmara",
                number: 51,
                nationality: "Brazil",
                image: "driver-rafael-camara.webp"
            },
            {
                name: "Oliver Bearman",
                number: 87,
                nationality: "United Kingdom",
                image: "driver-oliver-bearman.webp"
            }
        ]
    },
    {
        name: "Audi",
        image: "team-audi.webp",
        accent: "#BB0000",
        drivers: [
            {
                name: "Nico Hülkenberg",
                number: 27,
                nationality: "Germany",
                image: "driver-nico-hulkenberg.webp"
            },
            {
                name: "Gabriel Bortoleto",
                number: 5,
                nationality: "Brazil",
                image: "driver-gabriel-bortoleto.webp"
            }
        ]
    },
    {
        name: "Alpine",
        image: "team-alpine.webp",
        accent: "#FF87BC",
        drivers: [
            {
                name: "Pierre Gasly",
                number: 10,
                nationality: "France",
                image: "driver-pierre-gasly.webp"
            },
            {
                name: "Franco Colapinto",
                number: 43,
                nationality: "Argentina",
                image: "driver-franco-colapinto.webp"
            }
        ]
    },
    {
        name: "Cadillac",
        image: "team-cadillac.webp",
        accent: "#B5A17A",
        drivers: [
            {
                name: "Sergio Pérez",
                number: 11,
                nationality: "Mexico",
                image: "driver-sergio-perez.webp"
            },
            {
                name: "Valtteri Bottas",
                number: 77,
                nationality: "Finland",
                image: "driver-valtteri-bottas.webp"
            }
        ]
    }
];



// DOM ELEMENTS


const teamGrid = document.querySelector("#team-grid");
const gridSearch = document.querySelector("#grid-search");
const teamFilter = document.querySelector("#team-filter");
const resultsCount = document.querySelector("#results-count");
const noResults = document.querySelector("#no-results");



// POPULATE TEAM FILTER


function populateTeamFilter() {
    teams.forEach(function (team) {
        const option = document.createElement("option");

        option.value = team.name;
        option.textContent = team.name;

        teamFilter.appendChild(option);
    });
}



// CREATE DRIVER CARD


function createDriverCard(driver, teamName) {
    return `
        <article class="driver-card">
            <div class="driver-photo">
                <img
                    src="images/${driver.image}"
                    alt="${driver.name}, ${teamName} Formula 1 driver"
                    loading="lazy">

                <span class="driver-number" aria-label="Car number ${driver.number}">
                    ${driver.number}
                </span>
            </div>

            <div class="driver-info">
                <p class="driver-team">${teamName}</p>
                <h4 class="driver-name">${driver.name}</h4>
                <p class="driver-nationality">${driver.nationality}</p>
            </div>
        </article>
    `;
}



// CREATE TEAM CARD


function createTeamCard(team, matchingDrivers) {
    const driverCards = matchingDrivers.map(function (driver) {
        return createDriverCard(driver, team.name);
    }).join("");

    return `
        <article class="team-card"
            style="--team-accent: ${team.accent}">

            <div class="team-card-header">
                <div>
                    <p>2026 CONSTRUCTOR</p>
                    <h3>${team.name}</h3>
                </div>

                <span class="team-tag">2 DRIVERS</span>
            </div>

            <div class="team-card-image">
                <img
                    src="images/${team.image}"
                    alt="${team.name} Formula 1 racing car"
                    loading="lazy">
            </div>

            <div class="driver-grid">
                ${driverCards}
            </div>
        </article>
    `;
}


// ========================================
// DISPLAY TEAMS AND DRIVERS
// ========================================

function displayTeams() {
    const searchTerm = gridSearch.value.trim().toLowerCase();
    const selectedTeam = teamFilter.value;

    let displayedTeams = [];
    let displayedDriverCount = 0;

    teams.forEach(function (team) {
        const teamMatches = team.name.toLowerCase().includes(searchTerm);

        const matchingDrivers = team.drivers.filter(function (driver) {
            const driverMatches =
                driver.name.toLowerCase().includes(searchTerm) ||
                driver.nationality.toLowerCase().includes(searchTerm) ||
                String(driver.number).includes(searchTerm);

            return teamMatches || driverMatches;
        });

        const matchesFilter =
            selectedTeam === "all" || team.name === selectedTeam;

        if (matchesFilter && matchingDrivers.length > 0) {
            displayedTeams.push(
                createTeamCard(team, matchingDrivers)
            );

            displayedDriverCount += matchingDrivers.length;
        }
    });

    teamGrid.innerHTML = displayedTeams.join("");

    resultsCount.textContent =
        `Showing ${displayedTeams.length} of ${teams.length} teams and ${displayedDriverCount} of 22 drivers.`;

    noResults.hidden = displayedTeams.length !== 0;
}



// SEARCH AND FILTER EVENTS

gridSearch.addEventListener("input", displayTeams);

teamFilter.addEventListener("change", displayTeams);



// INITIALIZE THE GRID

populateTeamFilter();
displayTeams();
