// POLE POSITION 2026
// HOME PAGE JAVASCRIPT


const visitorForm = document.querySelector("#visitor-form");
const visitorName = document.querySelector("#visitor-name");
const favoriteTeam = document.querySelector("#favorite-team");
const visitorMessage = document.querySelector("#visitor-message");

// Local storage key
const STORAGE_KEY = "polePositionFan";

// Display a personalized welcome message
function displayWelcome(name, team) {
    visitorMessage.textContent =
        `Welcome to the paddock, ${name}! Your support for ${team} is officially on the grid.`;

    visitorName.value = name;
    favoriteTeam.value = team;
}

// Restore previously saved visitor information
function loadFanInformation() {
    const savedFan = localStorage.getItem(STORAGE_KEY);

    if (savedFan) {
        try {
            const fan = JSON.parse(savedFan);

            if (
                fan.name &&
                fan.team &&
                favoriteTeam.querySelector(`option[value="${CSS.escape(fan.team)}"]`)
            ) {
                displayWelcome(fan.name, fan.team);
            }
        } catch (error) {
            localStorage.removeItem(STORAGE_KEY);
        }
    }
}

// Handle visitor form submission
visitorForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = visitorName.value.trim();
    const team = favoriteTeam.value;

    // Validate visitor information
    if (!name || !team) {
        visitorMessage.textContent =
            "Please enter your name and select your favorite team.";
        return;
    }

    // Create visitor information object
    const fanInformation = {
        name: name,
        team: team
    };

    // Save visitor information
    localStorage.setItem(STORAGE_KEY, JSON.stringify(fanInformation));

    // Display personalized welcome message
    displayWelcome(name, team);

    // Reset the form's input focus
    visitorName.blur();
});

// Load saved information when the page opens
loadFanInformation();
