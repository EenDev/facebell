//functions for matching faces
// Should we use python library? 
const PythonShell = require('python-shell').PythonShell;
const db = require("./database.js");
require('dotenv').config();

const accountSid = process.env.ACCOUNT_SID;
const authToken = process.env.AUTH_TOKEN;

const client = require('twilio')(accountSid, authToken);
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
                console.log(err);
    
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

async function check_face(path) {
    try {
        var options = {
            mode: 'text',
            pythonOptions: ['-u'],
            scriptPath: './Rekognition',
            args: [path]
        };
    
        PythonShell.run('detect.py', options, function (err, results) {
            if (err) 
                console.log(err);
    
            // Results is an array consisting of messages collected during execution
            console.log('results: %j', results);
        }).then(messages=>{
            console.log('results: %j', messages);

            // results is an array consisting of messages collected during execution
            switch(messages[0]) {
                case "0":
                    console.log("Error with Rekognition");
                    break;
                case "1":
                    console.log("Facial recognition successful");

                    if(messages[1] == 1) {
                        know_person(messages[2]);
                    } else {
                        unknown_person();
                    }

                    break;
                default:
                    console.log("Error with Rekognition");
                    console.log('results: %j', messages);
                    break;
            }
        });
    } catch(err) {
        console.log(err)
    }   
}

async function know_person(name) {
    const results = await db.query("SELECT * FROM accounts");

    for(var i in results) {
        const json = JSON.parse(results[i].data);
        const email = JSON.parse(results[i].email);

        console.log(email);

        const number_array = [];
        
        for(var j in json.numbers) {
            number_array.push(json.numbers[j].number);
        }

        console.log(number_array);

        var alert = false;

        for(var j in json.friends) {
            if(json.friends[j].name == name) {
                alert = true;
            }
        }

        //call sms code
        if(alert) {
            for(var j in number_array) {
                await alert_number(number_array[j], name);
            }

            const time = new Date();

            //add friend to json array
            const element = {name:name, time:time.toLocaleString("en-US", {dateStyle: "short", timeStyle:"short"})};
            json.history.push(element);

            //update database
            await db.query("UPDATE accounts SET data = ? WHERE email = ?", [JSON.stringify(json), email]);

            console.log("Histories succesfully updated");
        } else {
            for(var j in number_array) {
                await alert_number(number_array[j], "UKNOWN");
            }

            const time = new Date();

            //add friend to json array
            const element = {name:"UKNOWN", time:time.toLocaleString("en-US", {dateStyle: "short", timeStyle:"short"})};
            json.history.push(element);

            //update database
            await db.query("UPDATE accounts SET data = ? WHERE email = ?", [JSON.stringify(json), email]);

            console.log("Histories succesfully updated");
        }
    }
}

async function unknown_person() {
    const results = await db.query("SELECT * FROM accounts");

    for(var i in results) {
        const json = JSON.parse(results[i].data);
        const email = JSON.parse(results[i].email);


        const number_array = [];
        
        for(var j in json.numbers) {
            number_array.push(json.numbers[j].number);
        }

        console.log(number_array);

        for(var j in number_array) {
            await alert_number(number_array[j], "UKNOWN");
        }

        const time = new Date();

        //add friend to json array
        const element = {name:"UKNOWN", time:time.toLocaleString("en-US", {dateStyle: "short", timeStyle:"short"})};
        json.history.push(element);

        //update database
        await db.query("UPDATE accounts SET data = ? WHERE email = ?", [JSON.stringify(json), email]);

        console.log("Histories succesfully updated");
    }
}

async function alert_number(number, name) {
    // the phone number is in the for forma "+1" and then the 10 digit number
    // for example, "+16473038039"
    // run the code by typing:
    // node sms.js 
    // into the terminal 

    client.messages
    .create({
        body: `${name.replace('.', ' ')} is at your door.`,
        from: '+13658006098',
        to: '+1' + number
        })
    .then(message => console.log(message.sid));
}

module.exports = {
    register_faces,
    check_face
}