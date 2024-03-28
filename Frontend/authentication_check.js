console.log(localStorage.getItem('token'));

let headers = new Headers();

headers.append('Content-Type', 'application/json');
headers.append('Origin','http://localhost:3000');

fetch("http://localhost:3000/v1/account/authenticate", {
    method: "POST",
    mode: "cors",
    body: JSON.stringify({
        "email": localStorage.getItem('email'),
        "token": localStorage.getItem('token')
    }),
    headers: headers
}).then((response) => {
    if(response.status == 401) {
        location.href = 'Default.html'
    }
});