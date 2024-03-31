function load_phone_numbers() {
    const email = localStorage.getItem("email");
    const token = localStorage.getItem("token");
    
    let headers1 = new Headers();
    
    let hostname = location.hostname;
    
    if(!hostname) 
    hostname = "localhost"
    
    headers1.append('Content-Type', 'application/json');
    headers1.append('Origin',`http://${hostname}:3000`);
    
    fetch(`http://${hostname}:3000/v1/account/phone/list`, {
        method: "POST",
        mode: "cors",
        body: JSON.stringify({
            "email": email,
            "token": token
        }),
        headers: headers1
    }).then((response) => response.json())
    .then((responseJson) => {
        var table = document.getElementById("myTable");
        
        for(var number in responseJson.numbers) {
            console.log(responseJson.numbers[number]);
    
            let row = table.insertRow(-1);
            row.setAttribute("id", responseJson.numbers[number].name)
            let cell1 = row.insertCell(0).appendChild(document.createTextNode(responseJson.numbers[number].name));
            let cell2 = row.insertCell(1).appendChild(document.createTextNode(responseJson.numbers[number].number));
            let cell3 = row.insertCell(2);
            cell3.innerHTML = "<a onclick=\"delete_phone_number(\'"+ responseJson.numbers[number].name +"\')\" class=\"button2\"><i class=\"fa-regular fa-circle-xmark\"></i></a>";
        }
    });
}

function add_phone_number() {
    const name = document.getElementById("name").value;
    const number = document.getElementById("number").value;

    if(!name || !number) {
        return alert("Provide a name and number");
    }

    const email = localStorage.getItem("email");
    const token = localStorage.getItem("token");

    let headers = new Headers();

    let hostname = location.hostname;

    if(!hostname) 
        hostname = "localhost"

    headers.append('Content-Type', 'application/json');
    headers.append('Origin',`http://${hostname}:3000`);

    fetch(`http://${hostname}:3000/v1/account/phone/add`, {
        method: "POST",
        mode: "cors",
        body: JSON.stringify({
            "email": email,
            "token": token,
            "name": name,
            "number": number
        }),
        headers: headers
    }).then(() => {
        location.reload();
    });
}

function delete_phone_number(id) {
    const email = localStorage.getItem("email");
    const token = localStorage.getItem("token");

    let headers2 = new Headers();

    let hostname = location.hostname;

    if(!hostname) 
        hostname = "localhost"

    headers2.append('Content-Type', 'application/json');
    headers2.append('Origin',`http://${hostname}:3000`);

    fetch(`http://${hostname}:3000/v1/account/phone/remove`, {
    method: "DELETE",
    mode: "cors",
    body: JSON.stringify({
        "email": email,
        "token": token,
        "name" : id
    }),
    headers: headers2
}).then(() => {
    location.reload();
});
}



function delete_account() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    let headers = new Headers();

    let hostname = location.hostname;

    if(!hostname) 
        hostname = "localhost"

    headers.append('Content-Type', 'application/json');
    headers.append('Origin',`http://${hostname}:3000`);

    fetch(`http://${hostname}:3000/v1/account/delete`, {
        method: "DELETE",
        mode: "cors",
        body: JSON.stringify({
            "email": email,
            "password": password
        }),
        headers: headers
    }).then((response) => {
        if(response.status == 200) {
            localStorage.clear();
            alert("Account Successfully Deleted");
            location.href = 'Default.html'
        } else {
            alert("Account Failed to Delete");
        }
    });
}

