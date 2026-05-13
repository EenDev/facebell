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
        
        let name2 = responseJson.history[responseJson.history.length - 1].name;
        let time2 = responseJson.history[responseJson.history.length - 1].time;

        var visits = new Object();

        for(var element = responseJson.history.length - 1; element > -1; element--) {
            console.log(responseJson.history[element]);

            let name = responseJson.history[element].name;
            let time = responseJson.history[element].time;

            if(name != "UNKNOWN" && name != "UKNOWN") {
                if(!(name in visits)) {
                    visits[name] = 1;
                } else {
                    visits[name] = visits[name] + 1;
                }
            }
    
            let row = document.createElement("div");
            row.setAttribute("class","row");
            row.innerHTML = `<p class="person">${name.replace('.', ' ')} RANG YOUR DOORBELL</p><p class="time">${time}</p>`;

            table.appendChild(row);
        }

        var items = Object.keys(visits).map(
            (key) => { return [key, visits[key]] });
        
        items.sort(
            (first, second) => { return second[1] - first[1] }
        );
        
        var sorted_visits = {};

        for(var i in items) {
            sorted_visits[items[i][0]] = items[i][1];
            if(i < 5) {
                console.log(i);
                document.getElementById(i+"-name").innerText = items[i][0].replace('.', ' ');
                document.getElementById(i+"-time").innerText = items[i][1];
            }
        }

        if(responseJson.history[responseJson.history.length - 1]) {
            fetch(`http://${hostname}:3000/v1/account/friend/photo`, {
                method: "POST",
                mode: "cors",
                body: JSON.stringify({
                    "email": email,
                    "token": token,
                    "name":name2
                }),
                headers: headers1
            }).then((response) => response.json())
            .then((responseJson) => {
                console.log(Date.parse(time2));
                console.log(Date.now() - Date.parse(time2));
                if(Date.now() - Date.parse(time2) < 5 * 60 * 1000) {
                    document.getElementById("alert-image").src = "data:image/png;base64, " + responseJson.base64;
                document.getElementById("alert-text").innerHTML = `<span style="font-weight:800;font-size:60px">ALERT</span><br/>${name2.replace('.', ' ')} IS AT THE DOOR`;
                }
            });
        }
    });
}
