const express = require("express");
const cors = require("cors");
const app = express(); // קודם יוצרים את ה-app
app.use(cors());
// middlewars
app.use(express.json());


const PORT = 5000;

let transactions = [
  {
    id: 1,
    name: "Emily",
    amount: "3000",
    type: "expense",
  },
];


app.get("/transactions", (req, res) => {
  res.json(transactions);
});
app.post("/transactions", (req, res) => {
  let data = req.body;
  transactions.push(data);
  res.json({
    message: "העסקה התוספה!",
    received: data,
  });
});

app.listen(PORT, () => {
  console.log(`app is running on ${PORT}`);
});
