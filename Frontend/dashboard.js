function load_recent_activity() {
    const email = localStorage.getItem("email");
    const token = localStorage.getItem("token");
    
    let headers1 = new Headers();
    
    let hostname = location.hostname;
    
    if(!hostname) 
            hostname = "localhost"
    
    headers1.append('Content-Type', 'application/json');
    headers1.append('Origin',`http://${hostname}:3000`);
    
    fetch(`http://${hostname}:3000/v1/account/history`, {
        method: "POST",
        mode: "cors",
        body: JSON.stringify({
            "email": email,
            "token": token
        }),
        headers: headers1
    }).then((response) => response.json())
    .then((responseJson) => {
        var table = document.getElementById("recent-activity");
        
        for(var element = responseJson.history.length - 1; element > -1; element--) {
            console.log(responseJson.history[element]);

            let name = responseJson.history[element].name;
            let time = responseJson.history[element].time;
    
            let row = document.createElement("div");
            row.setAttribute("class","row");
            row.innerHTML = `<p class="person">${name} RANG YOUR DOORBELL</p><p class="time">${time}</p>`;

            table.appendChild(row);
        }
    });
}
