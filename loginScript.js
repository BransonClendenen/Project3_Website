//TODO: change example data to functions that grab data from api
//data needs to be grabbed AFTER the user is logged in
//essentially the user logs in, login manages any incorrect or uncreated accounts
//if login is successful, then data pulled from api, gets structured into a data array
//then everything loads for the client

const exampleData = [
    {enemies: "50", time: "180", exp: "43", gold: "5"},
    {enemies: "35", time: "70", exp: "24", gold: "2"}
]
let exampleName = "Branquavious Johnson"

document.addEventListener("DOMContentLoaded", () => {
    if (window.location.pathname.endsWith("battlelog.html")){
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

let loginForm = document.getElementById("loginForm")

loginForm.addEventListener("submit", function(form){
    form.preventDefault();

    const btn = form.submitter.value

    if(btn === "Sign In"){
        console.log("logging in")
        //do login shit
        window.location.href = "battlelog.html";
    }else if(btn === "Make Account"){
        console.log("make an account")
        //do account making shit
        window.location.href = "battlelog.html";
    }
})







