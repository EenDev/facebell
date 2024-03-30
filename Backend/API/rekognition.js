//functions for matching faces
// Should we use python library? 
const PythonShell = require('python-shell').PythonShell;

//write functions to interact with rekognition given a path to a image


function register_faces(arg1, arg2) {
    
    // spawn new child process to call the python script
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
    });
}

function check_face(path) {
    var options = {
        mode: 'text',
        pythonOptions: ['-u'],
        scriptPath: './Rekognition',
        args: [path]
    };

    PythonShell.run('detect.py', options, function (err, results) {
        if (err) 
            throw err;

        // Results is an array consisting of messages collected during execution
        console.log('results: %j', results);
    }).then(messages=>{
        // results is an array consisting of messages collected during execution
        console.log('results: %j', messages);
    });;
}

module.exports = {
    register_faces,
    check_face
}