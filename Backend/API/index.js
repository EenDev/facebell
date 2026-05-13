//use express library for easy API creation
//use con from database.js, this is the connection to the MySQL database
const express = require("express");
const fs = require("fs");
const jwt = require("jsonwebtoken");
const cors = require('cors')
require('dotenv').config();

const db = require("./database.js");
const encrypt = require("./encrypt.js");
const rekog = require("./rekognition.js");


//create api
const api = express();
//enable use of json with express
api.use(express.json({ limit: '50mb' }));
api.use(cors({origin:true,credentials: true}));

//account registration
api.post("/v1/account/register", async (req, res) => {
    if(!req.body.username || !req.body.email || !req.body.password) {
        return res.sendStatus(400);
    }

    //check if account already exists
    try {
        const results = await db.query('select email from accounts');
        
        //creates email array from database results
        var emails = new Array(results.length);
        for(var i = 0; i < results.length; i++) {
            emails[i] = results[i].email;
        }

        //check if email is already in use
        if(emails.includes(req.body.email)) {
            return res.json({status: "failed", message:"Email already in use."});
        }
    } catch (err) {
        console.log(err);
        return res.sendStatus(500);
    }

    //create new account
    //hash password 
    const password = await encrypt.hash(req.body.password);
    const json = "{ \"friends\": [], \"numbers\": [], \"history\": []}";
    
    try {
        await db.query(`INSERT INTO accounts (email, username, password, data) VALUES (?, ?, ?, ?)`, [req.body.email, req.body.username, password, json]);
        
        //create jwt and give to user
        const token = jwt.sign({id:req.body.email}, process.env.JWT_SECRET, {expiresIn: '1h'});
        return res.json({
            status: "succeeded",
            token: token
        }); 
    } catch (err) {
        console.log(err);
        return res.sendStatus(500);
    }
});

//account login
api.post("/v1/account/login", async (req, res) => {
    //check if account exists
    try {
        const results = await db.query('SELECT * FROM accounts WHERE email = ?', [req.body.email]);
        const account = results[0];

        //check if account exists and if password is correct
        if(!account || !await encrypt.compare(req.body.password, account.password)) {
            return res.json({
                status: "failed",
                message:"Invaild email or password."
            });
        }

        //create jwt and give to user
        const token = jwt.sign({id:account.email}, process.env.JWT_SECRET, {expiresIn: '1h'});
        return res.json({
            status: "succeeded",
            token: token
        }); 
    } catch (err) {
        console.log(err);
        return res.sendStatus(500);
    }
});

//account deletion
api.delete("/v1/account/delete", async (req, res) => {
    //verify correct email and password
    console.log("delete request");
    if(!req.body.email || !req.body.password || !req.body) {
        return res.sendStatus(400);
    }
    try { 
        const results = await db.query("SELECT * FROM accounts WHERE email = ?", [req.body.email]);
        const account = results[0];

        //check if account exists and if password is correct
        if(!account || !await encrypt.compare(req.body.password, account.password)) {
            return res.json({message:"Invaild email or password."});
        }
    } catch (err) {
        console.log(err);
        return res.sendStatus(500);
    }

    try {
        await db.query("DELETE FROM accounts WHERE email = ?", [req.body.email]);
        return res.sendStatus(200);
    } catch (err) {
        console.log(err);
        return res.sendStatus(500);
    }
}); 

api.post("/v1/account/authenticate", async (req, res) => {
    try {
        if(!req.body.email || !req.body.token) {
            return res.sendStatus(401);
        }

        //extract email from jwt
        const email = jwt.verify(req.body.token, process.env.JWT_SECRET).id;

        //check jwt token validity 
        if(!jwt.verify(req.body.token, process.env.JWT_SECRET) || email != req.body.email) {
            return res.sendStatus(401);
        }

        //check database for email
        const results = await db.query('select email from accounts');
        
        //creates email array from database results
        var emails = new Array(results.length);
        for(var i = 0; i < results.length; i++) {
            emails[i] = results[i].email;
        }

        //check if email is already in use
        if(!emails.includes(req.body.email)) {
            return res.sendStatus(401);
        }
        
        return res.sendStatus(200);
    } catch (err) { 
        console.log(err);
        return res.sendStatus(500);
    }
});

api.post("/v1/rekognition/initialize", async (req, res) => {
    try {
        if(!req.body.email || !req.body.token) {
            return res.sendStatus(401);
        }

        //extract email from jwt
        const email = jwt.verify(req.body.token, process.env.JWT_SECRET).id;

        //check jwt token validity 
        if(!jwt.verify(req.body.token, process.env.JWT_SECRET) || email != req.body.email) {
            return res.sendStatus(401);
        }

        const results = await db.query('SELECT data FROM accounts WHERE email = ?', [req.body.email]);
        const json = JSON.parse(data[0].data);  
        
        return res.sendStatus(200);
    } catch (err) { 
        console.log(err);
        return res.sendStatus(500);
    }
});


/*  add friends to an account
*
*   request requireds token, email, friend name, and image base64  
*
*/
api.post("/v1/account/friend/add", async (req, res) => {
    try {
        //extract email from jwt
        const email = jwt.verify(req.body.token, process.env.JWT_SECRET).id;

        //check jwt token validity 
        if(!jwt.verify(req.body.token, process.env.JWT_SECRET) || email != req.body.email) {
            return res.sendStatus(401);
        }

        const path = __dirname + '\\friends\\' + req.body.name.replace(/\s+/g, '') + Math.floor(Math.random() * 10000) + '.png';

        const buffer = Buffer.from(req.body.base64, "base64");
        fs.writeFileSync(path, buffer);

        //read user json
        const data = await db.query("SELECT data FROM accounts WHERE email = ?", [req.body.email]);
        const json = JSON.parse(data[0].data);

        //add friend to json array
        const element = {name:req.body.name, path:path};
        json.friends.push(element);

        //update database
        await db.query("UPDATE accounts SET data = ? WHERE email = ?", [JSON.stringify(json), req.body.email]);
    
        rekog.register_faces(path, req.body.name);

        return res.sendStatus(200);
    } catch (err) {
        console.log(err);
        return res.sendStatus(500);
    }
});

/*  removes friends from an account
*
*   request requireds token, email, and friend name
*
*/
api.delete("/v1/account/friend/remove", async (req, res) => {
    try {
        //get id (email) from jwt
        const jwt_result = jwt.verify(req.body.token, process.env.JWT_SECRET)
        const email = jwt_result.id;

        //check jwt validity
        if(!jwt_result || email != req.body.email) {
            return res.sendStatus(401);
        }

        //check if friend exists
        //read user json
        const data = await db.query("SELECT data FROM accounts WHERE email = ?", [req.body.email]);
        const json = JSON.parse(data[0].data);

        //delete file locally
        const deletion_friend = json.friends.filter(friend => friend.name == req.body.name);
        for(var element in deletion_friend) {
            fs.unlinkSync(deletion_friend[element].path);
        }

        //remove friend from list
        const filtered_friends = json.friends.filter(friend => friend.name !== req.body.name);
        json.friends = filtered_friends;

        //update the database
        await db.query("UPDATE accounts SET data = ? WHERE email = ?", [JSON.stringify(json), req.body.email]);
        return res.sendStatus(200);
    } catch (err) {
        console.log(err);
        return res.sendStatus(500);
    }
});

/*  get list of friends and face images from an account
*
*   request requireds token and email
*
*/
api.post("/v1/account/friend/list", async (req, res) => {
    try {
        //get id (email) from jwt
        const jwt_result = jwt.verify(req.body.token, process.env.JWT_SECRET)
        const email = jwt_result.id;

        //check jwt validity
        if(!jwt_result || email != req.body.email) {
            return res.sendStatus(401);
        }

        //check if friend exists
        //read user json
        const data = await db.query("SELECT data FROM accounts WHERE email = ?", [req.body.email]);
        const json = JSON.parse(data[0].data);

        return res.json(json);
    } catch (err) {
        console.log(err);
        return res.sendStatus(500);
    }
});

/*  get image for friend
*
*   request requireds token and email and friend name
*
*/
api.post("/v1/account/friend/photo", async (req, res) => {
    try {
        //get id (email) from jwt
        const jwt_result = jwt.verify(req.body.token, process.env.JWT_SECRET)
        const email = jwt_result.id;

        //check jwt validity
        if(!jwt_result || email != req.body.email || !req.body.name) {
            return res.sendStatus(401);
        }

        //check if friend exists
        //read user json
        const data = await db.query("SELECT data FROM accounts WHERE email = ?", [req.body.email]);
        const json = JSON.parse(data[0].data);

        let path = '';

        for(var friend in json.friends) {
            if(json.friends[friend].name == req.body.name) {
                path = json.friends[friend].path;
            }
        }

        const base64 = fs.readFileSync(path, 'base64');

        const resJson = {
            base64: String(base64)
        };

        return res.json(resJson);
    } catch (err) {
        console.log(err);
        return res.sendStatus(500);
    }
});

/*  add phone numbers to an account
*
*   request requireds token, email, friend name, and a number  
*
*/
api.post("/v1/account/phone/add", async (req, res) => {
    try {
        //extract email from jwt
        const email = jwt.verify(req.body.token, process.env.JWT_SECRET).id;

        //check jwt token validity 
        if(!jwt.verify(req.body.token, process.env.JWT_SECRET) || email != req.body.email) {
            return res.sendStatus(401);
        }

        //read user json
        const data = await db.query("SELECT data FROM accounts WHERE email = ?", [req.body.email]);
        const json = JSON.parse(data[0].data);

        //add friend to json array
        const element = {name:req.body.name, number:req.body.number};
        json.numbers.push(element);

        //update database
        await db.query("UPDATE accounts SET data = ? WHERE email = ?", [JSON.stringify(json), req.body.email]);

        return res.sendStatus(200);
    } catch (err) {
        console.log(err);
        return res.sendStatus(500);
    }
});

/*  removes phone numbers from an account
*
*   request requireds token, email, and friend name
*
*/
api.delete("/v1/account/phone/remove", async (req, res) => {
    try {
        //get id (email) from jwt
        const jwt_result = jwt.verify(req.body.token, process.env.JWT_SECRET)
        const email = jwt_result.id;

        //check jwt validity
        if(!jwt_result || email != req.body.email) {
            return res.sendStatus(401);
        }

        //check if friend exists
        //read user json
        const data = await db.query("SELECT data FROM accounts WHERE email = ?", [req.body.email]);
        const json = JSON.parse(data[0].data);

        //remove friend from list
        const filtered_numbers = json.numbers.filter(number => number.name !== req.body.name);
        json.numbers = filtered_numbers;

        //update the database
        await db.query("UPDATE accounts SET data = ? WHERE email = ?", [JSON.stringify(json), req.body.email]);
        return res.sendStatus(200);
    } catch (err) {
        console.log(err);
        return res.sendStatus(500);
    }
});


/*  get list of phone numbers and names from an account
*
*   request requireds token and email
*
*/
api.post("/v1/account/phone/list", async (req, res) => {
    try {
        //get id (email) from jwt
        const jwt_result = jwt.verify(req.body.token, process.env.JWT_SECRET)
        const email = jwt_result.id;

        //check jwt validity
        if(!jwt_result || email != req.body.email) {
            return res.sendStatus(401);
        }

        //check if friend exists
        //read user json
        const data = await db.query("SELECT data FROM accounts WHERE email = ?", [req.body.email]);
        const json = JSON.parse(data[0].data);

        return res.json(json);
    } catch (err) {
        console.log(err);
        return res.sendStatus(500);
    }
});

/*  get visit history from an account
*
*   request requireds token and email
*
*/
api.post("/v1/account/history", async (req, res) => {
    try {
        //get id (email) from jwt
        const jwt_result = jwt.verify(req.body.token, process.env.JWT_SECRET)
        const email = jwt_result.id;

        //check jwt validity
        if(!jwt_result || email != req.body.email) {
            return res.sendStatus(401);
        }

        //check if friend exists
        //read user json
        const data = await db.query("SELECT data FROM accounts WHERE email = ?", [req.body.email]);
        const json = JSON.parse(data[0].data);

        return res.json(json);
    } catch (err) {
        console.log(err);
        return res.sendStatus(500);
    }
});

//Place holder function
api.post("/v1/detected-face", async (req,res) => {
    try {
        console.log(req.body.path);

        rekog.check_face(req.body.path);
        
        return res.sendStatus(200);
    } catch (err) { 
        console.log(err);
        return res.sendStatus(500);
    }
});

api.listen(3000, () => console.log("API server is running on port 3000..."));