//TODO: change example data to functions that grab data from api
//data needs to be grabbed AFTER the user is logged in
//essentially the user logs in, login manages any incorrect or uncreated accounts
//if login is successful, then data pulled from api, gets structured into a data array
//then everything loads for the client
//FINIFHED

//CONNECT MEEEEE
const API_BASE_AUTH = "/api/auth";
const API_BASE_GAME = "/api/game";

function getToken(){
    return localStorage.getItem("auth_token") || "";
}
function getStoredUser(){
    try{
        const raw = localStorage.getItem("user");
        if (!raw)
            return null;
        return JSON.parse(raw);
    }catch (e)
    {
        console.error("Failed to parse stored user:", e);
        return null;
    }
}

function clearAuth(){
    localStorage.removeItem("auth_token");
    localStorage.removeItem("user");
}
function requireAuth(){
    const token = getToken();
    const user = getStoredUser();

    if (!token || !user){
        window.location.href = "login.html";
        return null;
    }

    return user;
}


document.addEventListener("DOMContentLoaded",() =>{
    const path = window.location.pathname;

    const toBattleButton = document.getElementById("toBattle");
    const toBlogButton = document.getElementById("toBlog");
    const logOutButton = document.getElementById("logOut");

    if (toBattleButton){
        toBattleButton.addEventListener("click", () => {
            window.location.href = "battlelog.html";
        });
    }

    if (toBlogButton){
        toBlogButton.addEventListener("click", () =>{
            window.location.href = "blog.html";
        });
    }

    if (logOutButton) {
        logOutButton.addEventListener("click", ()=>{
            console.log("Logging out, clearing auth...");
            clearAuth();

            window.location.href = "login.html";
        });
    }

    const user = requireAuth();
    if (!user) return;

    loadUsername(user.username);

    if (path.endsWith("battlelog.html")){
        const profileData=[
            {
                coins: user.profile_coins,
                health: user.profile_max_health,
                speed: user.profile_speed,
                attack_damage: user.profile_attack_damage,
                attack_speed: user.profile_attack_speed,
            },];

        createProfileData(profileData);

        //LOAD HISTORY FROM API
        loadHistoryFromAPI(); // real history btw factchecked true
    }
});

async function loadHistoryFromAPI(){
    const token = getToken();
    if (!token)
        return;

    try{
        const res = await fetch(`${API_BASE_GAME}/history`, {
            headers:{
                "Authorization": `Bearer ${token}`,
            },
        });

        if (!res.ok) {
            console.error("Failed to fetch history:", res.status);
            return;
        }

        const rows = await res.json();

        //transformed into format createLog expects
        const mapped = rows.map((run) => ({
            enemies: run.enemies_killed,
            time: run.time_survived,
            exp: run.exp_earned,
            gold: run.coins_collected,
            created_at: run.created_at,
        }));

        createLog(mapped);
    }catch (err)
    {
        console.error("there was an error calling /api/game/history:", err);
    }
}

function createProfileData(data){
    console.log("creating Profile info");
    const container = document.getElementById("profileDiv");
    if (!container){
        console.warn("profileDiv container not found.");
        return;
    }

    container.innerHTML = "";

    data.forEach((item) => {
        const coins = document.createElement("p");
        coins.textContent = "Profile Coins: " + item.coins;

        const health = document.createElement("p");
        health.textContent = "Max Health Level: " + item.health;

        const speed = document.createElement("p");
        speed.textContent = "Speed Level: " + item.speed;

        const attack_damage = document.createElement("p");
        attack_damage.textContent =
            "Attack Damage Level: " + item.attack_damage;

        const attack_speed = document.createElement("p");
        attack_speed.textContent =
            "Attack Speed Level: " + item.attack_speed;

        container.appendChild(coins);
        container.appendChild(health);
        container.appendChild(speed);
        container.appendChild(attack_damage);
        container.appendChild(attack_speed);
    });
}

function createLog(data){
    console.log("CREATING LOG, DO NOT MOVE");
    const container = document.getElementById("containerLog");

    if (!container){
        console.warn("containerLog not found.");
        return;
    }



    data.forEach((item) => {
        const log = document.createElement("div");
        log.classList.add("battleDiv");

        const enemiesLabel = document.createElement("p");
        enemiesLabel.textContent = "Enemies killed: " + item.enemies;

        const timeLabel = document.createElement("p");
        timeLabel.textContent = "Time Survived: " + item.time;

        const expLabel = document.createElement("p");
        expLabel.textContent = "Exp Collected: " + item.exp;

        const goldLabel = document.createElement("p");
        goldLabel.textContent = "Gold Collected: " + item.gold;

        //rhis is for date and time
        if (item.created_at){
            const dateLabel = document.createElement("p");
            dateLabel.textContent = "Run Date: " + item.created_at;
            log.appendChild(dateLabel);
        }

        log.appendChild(enemiesLabel);
        log.appendChild(timeLabel);
        log.appendChild(expLabel);
        log.appendChild(goldLabel);
        container.appendChild(log);
    });
}

function loadUsername(name){
    const label = document.getElementById("statusLabel");
    if (!label)
        return;
    label.textContent=name;
}