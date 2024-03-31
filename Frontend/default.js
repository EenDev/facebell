function register() {
    const email = document.getElementById("email").value;
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    let headers = new Headers();

    let hostname = location.hostname;
    
    if(!hostname) 
        hostname = "localhost"

    headers.append('Content-Type', 'application/json');
    headers.append('Origin',`http://${hostname}:3000`);

    fetch(`http://${hostname}:3000/v1/account/register`, {
        method: "POST",
        mode: "cors",
        body: JSON.stringify({
            "email": email,
            "password": password,
            "username": username
        }),
        headers: headers
    }).then((response) => response.json())
    .then((responseJson) => {
        if(responseJson.status == "succeeded") {
            localStorage.setItem('token', responseJson.token);
            localStorage.setItem('email', email);

            location.href = 'dashboard.html'
        } else if (responseJson.status == "failed") {
            alert(responseJson.message);
        }
    });
}