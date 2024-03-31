function updateTime() {
    const now = new Date();

    let hour = now.getHours();
    let minute = now.getMinutes();

    let time = hour + ':' + minute

    document.getElementById('time').innerText = time;
}

setInterval(updateTime, 15);

let headers = new Headers();

let hostname = location.hostname;

if(!hostname) 
    hostname = "localhost"

headers.append('Content-Type', 'application/json');
headers.append('Origin',`http://${hostname}:3000`);

fetch(`http://${hostname}:3000/v1/account/authenticate`, {
    method: "POST",
    mode: "cors",
    body: JSON.stringify({
        "email": localStorage.getItem('email'),
        "token": localStorage.getItem('token')
    }),
    headers: headers
}).then((response) => {
    if(response.status != 200) {
        location.href = 'Default.html'
    }
});
