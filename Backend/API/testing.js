const db = require("./database.js");
require('dotenv').config();

const accountSid = process.env.ACCOUNT_SID;
const authToken = process.env.AUTH_TOKEN;

const client = require('twilio')(accountSid, authToken);

async function know_person(name) {
    const results = await db.query("SELECT * FROM accounts");

    for(var i in results) {
        const json = JSON.parse(results[i].data);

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
        } else {
            for(var j in number_array) {
                await alert_number(number_array[j], "UKNOWN");
            }
        }
    }
}

async function unknown_person() {
    const results = await db.query("SELECT * FROM accounts");

    for(var i in results) {
        const json = JSON.parse(results[i].data);

        const number_array = [];
        
        for(var j in json.numbers) {
            number_array.push(json.numbers[j].number);
        }

        console.log(number_array);

        for(var j in number_array) {
            await alert_number(number_array[j], "UKNOWN");
        }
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
        body: `${name} is at your door.`,
        from: '+13658006098',
        to: '+1' + number
        })
    .then(message => console.log(message.sid));
}