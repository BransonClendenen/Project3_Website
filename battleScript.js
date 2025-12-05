//TODO: change example data to functions that grab data from api
//data needs to be grabbed AFTER the user is logged in
//essentially the user logs in, login manages any incorrect or uncreated accounts
//if login is successful, then data pulled from api, gets structured into a data array
//then everything loads for the client

const profileData = [
    {health: "2", speed: "4", attack_damage: "9", attack_speed: "7"}
]

const exampleData = [
    {enemies: "50", time: "180", exp: "43", gold: "5"},
    {enemies: "35", time: "70", exp: "24", gold: "2"}
]
let exampleName = "Branquavious Johnson"

document.addEventListener("DOMContentLoaded", () => {
    if (window.location.pathname.endsWith("battlelog.html")){
        createProfileData(profileData);
        createLog(exampleData);
        loadUsername(exampleName);
    }
    if (window.location.pathname.endsWith("blog.html")){
        loadUsername(exampleName);
    }
});

if(window.location.search != ""){
    let queryString = window.location.search;
    const params = new URLSearchParams(queryString);

    let output = "";
    output += `Username: ${params.get('username')} <br>`;
    output += `Password: ${params.get('password')} <br>`;

    //TODO:
    //use inputs to check api, if valid allow user to access other pages
    //otherwise have user either re-enter info or create account
}

//navbar buttons bullshit
let toBattleButton = document.getElementById("toBattle")
let toBlogButton = document.getElementById("toBlog")
let logOutButton = document.getElementById("logOut")

toBattleButton.addEventListener("click", function() {
    console.log("button battle")
    window.location.href = "battlelog.html";
});

toBlogButton.addEventListener("click", function() {
    window.location.href = "blog.html";
    console.log("button blog")
});

logOutButton.addEventListener("click", function() {
    window.location.href = "login.html";
    console.log("button login")
    //clear any user data
});

//lets see if i cant figure out how to do this without blowing up everything
//dyamically create divs based on the api information

function createProfileData(data){
    console.log("creating Profile info")
    const container = document.getElementById("profileDiv")

    data.forEach(item =>{
        const health = document.createElement("p");
        health.textContent = "Max Health Level: " + item.health;
        
        const speed = document.createElement("p");
        speed.textContent = "Speed Level: " + item.speed;
        
        const attack_damage = document.createElement("p");
        attack_damage.textContent = "Attack Damage Level: " + item.attack_damage;
        
        const attack_speed = document.createElement("p");
        attack_speed.textContent = "Attack Speed Level: " + item.attack_speed;

        container.appendChild(health);
        container.appendChild(speed);
        container.appendChild(attack_damage);
        container.appendChild(attack_speed);
    })
}

function createLog(data){
    console.log("CREATING LOG");
    const container = document.getElementById("containerLog")

    //dynamically creating each card, apply style, and send to screen
    data.forEach(item => {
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

        log.appendChild(enemiesLabel);
        log.appendChild(timeLabel);
        log.appendChild(expLabel);
        log.appendChild(goldLabel);
        container.appendChild(log);
    })
}

//update the statusLabel to the profile name of whoever logged in
function loadUsername(data){
    const label = document.getElementById("statusLabel");
    label.innerHTML = data;
}







