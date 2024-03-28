//functions for matching faces
// Should we use python library? 

//write functions to interact with rekognition given a path to a image

function register_faces(friends) {
    const express = require('express')
    const {spawn} = require('child_process');
    const app = express()
    const port = 3000
    app.get('/', (req, res) => {
    
    var dataToSend;
    // spawn new child process to call the python script
    // arg1 is img url, arg2 is name
    const python = spawn('python', ['Rekognition/images.py', arg1, arg2]);
    // collect data from script
    python.stdout.on('data', function (data) {
    console.log('Pipe data from python script ...');
    dataToSend = data.toString();
    });
    // in close event we are sure that stream from child process is closed
    python.on('close', (code) => {
    console.log(`child process close all stdio with code ${code}`);
    // send data to browser
    res.send(dataToSend)
    });
    
    })
    app.listen(port, () => console.log(`Example app listening on port 
        ${port}!`))
    }

function check_face(path) {

    const result = 0;

    return result;
}