//functions for matching faces
// Should we use python library? 
const {spawn} = require('child_process');

//write functions to interact with rekognition given a path to a image


function register_faces(arg1, arg2) {
    
    // spawn new child process to call the python script
    // arg1 is img url, arg2 is name
    // IF NOT WORKING ON OTHER SYSTEMS, TRY CHANGING 'py' to 'python'
    const python = spawn('py', ['images.py', arg1, arg2]);
    // collect data from script
    python.stdout.on('data', function (data) {
        console.log('Pipe data from python script ...');
        dataToSend = data.toString();
    });

    // error check
    python.stderr.on('data', function (data) {
        console.error('Error from Python script:', data.toString());
    });

    // in close event we are sure that stream from child process is closed
    python.on('close', (code) => {
        console.log(`child process close all stdio with code ${code}`);
    });
}

function check_face(path) {

    const result = 0;

    return result;
}