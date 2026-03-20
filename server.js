const express = require("express");
const app = express();
const port = 3000;

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});

app.get("/", (req, res) => {
    res.send("Welcome! Try /greetings/your-name OR Try /roll/number to roll a dice with that many sides."      
    );
});

app.get("/greetings/:username", (req, res) => {
    const username = req.params.username;
    res.send(`Hello there, ${username}!`);
});

app.get("/roll/:number", (req, res) => {
    const numberParam = req.params.number;
    const number = parseInt(numberParam, 10);

    if (isNaN(number)) {
        res.send("You must specify a number.");
        return;
    }

    const roll = Math.floor(Math.random() * number);
    res.send(`You rolled a ${roll}.`);
});

