//TODO: change example data to functions that grab data from api
//data needs to be grabbed AFTER the user is logged in
//essentially the user logs in, login manages any incorrect or uncreated accounts
//if login is successful, then data pulled from api, gets structured into a data array
//then everything loads for the client

//same api godot client uses ignore the other two
//const API_BASE = "http://192.168.1.126:3000/api/auth";
//const API_BASE = "http://localhost:3000/api/auth";
const API_BASE = "/api/auth";

//auth storage
function setAuth(token, user){
    if (token && user){
        localStorage.setItem("auth_token", token);
        localStorage.setItem("user", JSON.stringify(user));
    }
}

function clearAuth(){
    localStorage.removeItem("auth_token");
    localStorage.removeItem("user");
}

function getToken(){
    return localStorage.getItem("auth_token") || "";
}

function getStoredUser(){
    try{
        const raw = localStorage.getItem("user");
        if (!raw) return null;
        return JSON.parse(raw);
    }catch (e)
    {
        console.error("hey asshole, failed to parse stored user", e);
        return null;
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const loginForm = document.getElementById("loginForm");
    const statusLabel = document.getElementById("loginStatus");

    //if already logged in, they go to battlelog
    if (getToken() && getStoredUser()){
        window.location.href = "battlelog.html";
        return;
    }

    if (!loginForm)
        return;

    loginForm.addEventListener("submit", async (event) =>{
        event.preventDefault();

        const btnValue = event.submitter ? event.submitter.value : "Sign In";

        const usernameInput = document.getElementById("username");
        const passwordInput = document.getElementById("password");

        const username = (usernameInput?.value || "").trim();
        const password = passwordInput?.value || "";

        if (!username || !password)
        {
            statusLabel.textContent = "Please enter both username and password.";
            return;
        }
        const isRegister = btnValue === "Make Account";
        const endpoint = isRegister ? "/register" : "/login";

        statusLabel.textContent = isRegister
            ? "Creating account..."
            : "Logging in...";

            try{
            const res = await fetch(`${API_BASE}${endpoint}`,{
                method: "POST",
                headers:{"Content-Type": "application/json"},
                body: JSON.stringify({ username, password }),
            });

            let data;
            try {
                data = await res.json();
            } catch (_){
                data={};
            }

            if (!res.ok){
                const msg =
                    data.error ||
                    `Error: ${isRegister ? "registration":"login"}failed (HTTP ${res.status})`;
                statusLabel.textContent = msg;
                return;
            }

            // expecting uhh {token, user:{ ... }}
            if (!data.token || !data.user){
                statusLabel.textContent = "Success, but missing token/user from server :(";
                return;
            }

            setAuth(data.token, data.user);

            statusLabel.textContent = isRegister
                ? `Account created for ${data.user.username}. REDIRECTING, DO NOT MOVE...`
                : `Logged in as ${data.user.username}. REDIRECTING, DO NOT MOVE...`;

            // little delay but literally purely for UX; remove this if you want instant jump
            setTimeout(() =>{
                window.location.href = "battlelog.html";
            }, 400);
        }catch (err)
        {
            console.error("Auth request failed:", err);
            statusLabel.textContent = "Network error, please try again.";
        }
    });
});