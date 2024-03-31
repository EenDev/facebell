function setupImageUpload() {
    document.getElementById('fileInput').addEventListener('change', function () {
        var file = this.files[0];
        if (file) {
            var reader = new FileReader();
            reader.onload = function (e) {
                var imagePreview = document.getElementById('imagePreview');
                imagePreview.innerHTML = '<img src="' + e.target.result + '" alt="Image Preview" id="image-to-send">';
            };
            reader.readAsDataURL(file);
        }
        var a = document.getElementById('header1');
        a.style.marginTop = '0px';
    });
}

document.addEventListener("DOMContentLoaded", function () {
    setupImageUpload();
});

//load user's friends into friend table
/*
<tr>
<td>KABEER MAKKAR</td>
<td><a class="button2"><i class="fa-regular fa-circle-xmark"></i></a></td>
</tr>
*/

function load_friends() {
    const email = localStorage.getItem("email");
    const token = localStorage.getItem("token");

    let headers1 = new Headers();

    let hostname = location.hostname;

    if(!hostname) 
    hostname = "localhost"

    headers1.append('Content-Type', 'application/json');
    headers1.append('Origin',`http://${hostname}:3000`);

    fetch(`http://${hostname}:3000/v1/account/friend/list`, {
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
        
        for(var friend in responseJson.friends) {
            console.log(responseJson.friends[friend].name);

            const name = String(responseJson.friends[friend].name).replace('.', ' ');

            let row = table.insertRow(-1);
            row.setAttribute("id", responseJson.friends[friend].name)
            let cell1 = row.insertCell(0).appendChild(document.createTextNode(name));
            let cell2 = row.insertCell(1);
            cell2.innerHTML = "<a onclick=\"delete_friend(\'"+ responseJson.friends[friend].name +"\')\" class=\"button2\"><i class=\"fa-regular fa-circle-xmark\"></i></a>";
        }
    });
}

function add_friend() {
    let image = document.getElementById("image-to-send");
    const data = image.getAttribute("src").split(',')[1];

    const name = String(document.getElementById("name").value).replace(' ', '.');   

    console.log(name);

    const email = localStorage.getItem("email");
    const token = localStorage.getItem("token");

    let headers = new Headers();

    let hostname = location.hostname;

    if(!hostname) 
        hostname = "localhost"

    headers.append('Content-Type', 'application/json');
    headers.append('Origin',`http://${hostname}:3000`);

    fetch(`http://${hostname}:3000/v1/account/friend/add`, {
        method: "POST",
        mode: "cors",
        body: JSON.stringify({
            "email": email,
            "token": token,
            "name": name,
            "base64": data
        }),
        headers: headers
    }).then(() => {
        location.reload();
    });
}

function delete_friend(id) {
    const email = localStorage.getItem("email");
    const token = localStorage.getItem("token");

    let headers2 = new Headers();

    let hostname = location.hostname;

    if(!hostname) 
        hostname = "localhost"

    headers2.append('Content-Type', 'application/json');
    headers2.append('Origin',`http://${hostname}:3000`);

    fetch(`http://${hostname}:3000/v1/account/friend/remove`, {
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

