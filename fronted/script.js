
const API_URL = "http://localhost:3030/api/players";

let players = [];

const form = document.getElementById("playerFormElement");

function showMessage(message, type) {
    const box = document.getElementById("message");
    box.textContent = message;
    box.className = type;

    setTimeout(() => {
        box.textContent = "";
    }, 4000);
}

// GET - Load all players
async function loadPlayers() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to load players. Status: " + response.status);
        }

        players = await response.json();

        if (!Array.isArray(players)) {
            throw new Error("API did not return a player list.");
        }

        displayPlayers();
        updateStats();

    } catch (error) {
        document.getElementById("playerTable").innerHTML =
            `<tr><td colspan="8">${error.message}</td></tr>`;

        showMessage("Cannot connect to backend. Check port 3030.", "error");
    }
}

// Display players
function displayPlayers() {
    const table = document.getElementById("playerTable");
    const search = document.getElementById("searchInput").value.toLowerCase();

    const filtered = players.filter(player =>
        (player.playerName || "").toLowerCase().includes(search) ||
        (player.sportName || "").toLowerCase().includes(search) ||
        (player.coachName || "").toLowerCase().includes(search)
    );

    if (filtered.length === 0) {
        table.innerHTML =
            `<tr><td colspan="8">No players found.</td></tr>`;
        return;
    }

    table.innerHTML = filtered.map(player => `
        <tr>
            <td>${player.playerId}</td>
            <td><strong>${escapeHTML(player.playerName)}</strong></td>
            <td>${player.age}</td>
            <td>${escapeHTML(player.sportName)}</td>
            <td>${escapeHTML(player.coachName)}</td>
            <td><span class="skill">${escapeHTML(player.skillLevel)}</span></td>
            <td>${player.enrollmentDate || ""}</td>
            <td>
                <button class="edit-btn"
                    onclick="editPlayer(${player.playerId})">Edit</button>
                <button class="delete-btn"
                    onclick="deletePlayer(${player.playerId})">Delete</button>
            </td>
        </tr>
    `).join("");
}

// Escape text before inserting it into the table
function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

// Dashboard statistics
function updateStats() {
    document.getElementById("totalPlayers").textContent = players.length;

    const sports = new Set(players.map(p => p.sportName));
    document.getElementById("totalSports").textContent = sports.size;

    const advanced = players.filter(p =>
        (p.skillLevel || "").toLowerCase() === "advanced"
    );

    document.getElementById("advancedPlayers").textContent = advanced.length;
}

// POST and PUT - Save player
form.addEventListener("submit", async function(event) {
    event.preventDefault();

    const id = document.getElementById("playerId").value;

    const player = {
        playerName: document.getElementById("playerName").value.trim(),
        age: Number(document.getElementById("age").value),
        sportName: document.getElementById("sportName").value,
        coachName: document.getElementById("coachName").value.trim(),
        skillLevel: document.getElementById("skillLevel").value,
        enrollmentDate: document.getElementById("enrollmentDate").value
    };

    if (!player.playerName || !player.coachName || !player.age ||
        !player.sportName || !player.skillLevel || !player.enrollmentDate) {
        showMessage("Please fill all fields.", "error");
        return;
    }

    const button = document.getElementById("submitBtn");
    button.disabled = true;
    button.textContent = "Saving...";

    try {
        const response = await fetch(id ? `${API_URL}/${id}` : API_URL, {
            method: id ? "PUT" : "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(player)
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(errorText || `Request failed: ${response.status}`);
        }

        showMessage(
            id ? "Player updated successfully!" : "Player registered successfully!",
            "success"
        );

        resetForm();
        await loadPlayers();

    } catch (error) {
        showMessage("Save failed: " + error.message, "error");
    } finally {
        button.disabled = false;
        button.textContent = "Register Player";
    }
});

// Edit player
function editPlayer(id) {
    const player = players.find(p => p.playerId === id);

    if (!player) return;

    document.getElementById("playerId").value = player.playerId;
    document.getElementById("playerName").value = player.playerName;
    document.getElementById("age").value = player.age;
    document.getElementById("sportName").value = player.sportName;
    document.getElementById("coachName").value = player.coachName;
    document.getElementById("skillLevel").value = player.skillLevel;
    document.getElementById("enrollmentDate").value = player.enrollmentDate;

    document.getElementById("formTitle").textContent = "✏️ Update Player";
    document.getElementById("submitBtn").textContent = "Update Player";

    document.getElementById("playerForm").scrollIntoView({
        behavior: "smooth"
    });
}

// DELETE - Remove player
async function deletePlayer(id) {
    if (!confirm("Are you sure you want to delete this player?")) return;

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Delete failed. Status: " + response.status);
        }

        showMessage("Player deleted successfully!", "success");
        await loadPlayers();

    } catch (error) {
        showMessage(error.message, "error");
    }
}

// Clear form
function resetForm() {
    form.reset();

    document.getElementById("playerId").value = "";
    document.getElementById("formTitle").textContent = "➕ Register New Player";
    document.getElementById("submitBtn").textContent = "Register Player";
}

// Load players when page opens
loadPlayers();
