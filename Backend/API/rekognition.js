//functions for matching faces
// Should we use python library? 
const PythonShell = require('python-shell').PythonShell;

//write functions to interact with rekognition given a path to a image


function register_faces(arg1, arg2) {
    try {
        var options = {
            mode: 'text',
            pythonOptions: ['-u'],
            scriptPath: './Rekognition',
            args: [arg1, arg2]
        };
    
        PythonShell.run('upload.py', options, function (err, results) {
            if (err) 
                throw err;
    
            // Results is an array consisting of messages collected during execution
            console.log('results: %j', results);
        }).then(messages=>{
            // results is an array consisting of messages collected during execution
            console.log('results: %j', messages);
        });;
    } catch (err) {
        console.log(err);
    }
   
}

function check_face(path) {
    try {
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
    } catch(err) {
        console.log(err)
    }   
}

module.exports = {
    register_faces,
    check_face
}