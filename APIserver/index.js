// dataのimportはrequireで行う
const express = require("express");
const app = express();
app.use(express.json());

const cors = require("cors");
app.use(cors());

// app.listen(3000, console.log("サーバー起動"));

app.get("/", (req, res) => {
    res.send("プログラミング");
});

// 商品データをサーバーに格納
const products = require('./data.json');

// dataを取得できるようにしよう(GETメソッド)
app.get("/api/products", (req, res) => {
    res.send(products);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Server running on " + PORT));