function delete_account() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    let headers = new Headers();

    headers.append('Content-Type', 'application/json');
    headers.append('Origin','http://localhost:3000');

    fetch("http://localhost:3000/v1/account/delete", {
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

