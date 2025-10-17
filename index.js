const express = require('express');
const app = express();

const dbConnection = require('./config/dbConnection');

const User = require('./models/userSchema.js')

dbConnection();
app.use(express.json());


app.get("/", (req, res) => {
    return res.status(200).json("Welcome to the server>")
});

app.get("/users", async(req, res) => {
    try {
        const users = await User.find();
        return res.status(200).json({data: users});
    } catch (error) {
        return res.status(500).json({message: error.message})
        console.log(error);
        
    }
});

app.listen(8080, (req, res) => {
    console.log(`http://localhost:8080`);
})