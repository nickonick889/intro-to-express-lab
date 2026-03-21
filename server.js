const express = require("express");
const app = express();
const port = 3000;



app.get("/", (req, res) => {
    res.send(`
        Welcome! Try /greetings/your-name OR Try /roll/number to roll a die with that many sides.<br>
        OR try /collectibles/index to see the item at that index in our collectibles array.<br>
        OR try /shoes with query parameters min-price, max-price, and type to filter our shoe collection!<br>
        For example: /shoes?min-price=20&max-price=100&type=sandal
    `);
});

//exercise 1: 
app.get("/greetings/:username", (req, res) => {
    const username = req.params.username;
    res.send(`Hello there, ${username}!`);
});

//exercise 2:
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

//exercise 3:
  const collectibles = [
    { name: 'shiny ball', price: 5.95 },
    { name: 'autographed picture of a dog', price: 10 },
    { name: 'vintage 1970s yogurt SOLD AS-IS', price: 0.99 }
  ];

  app.get("/collectibles/:index", (req, res) => {
    const indexParam = req.params.index;
    const index = parseInt(indexParam, 10);

    if (isNaN(index) || index < 0 || index >= collectibles.length) {
        res.send("This item is not yet in stock. Check back soon!");
        return;
    }

    const item = collectibles[index];
    res.send(`So, you want the ${item.name}? For ${item.price}, it can be yours!`); 
  })

  //exercise 4:

  const shoes = [
      { name: "Birkenstocks", price: 50, type: "sandal" },
      { name: "Air Jordans", price: 500, type: "sneaker" },
      { name: "Air Mahomeses", price: 501, type: "sneaker" },
      { name: "Utility Boots", price: 20, type: "boot" },
      { name: "Velcro Sandals", price: 15, type: "sandal" },
      { name: "Jet Boots", price: 1000, type: "boot" },
      { name: "Fifty-Inch Heels", price: 175, type: "heel" }
  ];

app.get("/shoes", (req, res) => {
    let filteredShoes = shoes;

    const minPriceParam = req.query["min-price"];
    const maxPriceParam = req.query["max-price"];
    const typeParam = req.query.type;

    if (minPriceParam) {
        const minPrice = parseFloat(minPriceParam);
        if (!isNaN(minPrice)) {
            filteredShoes = filteredShoes.filter(shoe => shoe.price >= minPrice);
        }
    }

    if (maxPriceParam) {
        const maxPrice = parseFloat(maxPriceParam);
        if (!isNaN(maxPrice)) {
            filteredShoes = filteredShoes.filter(shoe => shoe.price <= maxPrice);
        }
    }

    if (typeParam) {
        filteredShoes = filteredShoes.filter(shoe => shoe.type === typeParam);
    }

    res.send(filteredShoes);
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});