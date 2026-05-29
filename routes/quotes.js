const express = require("express");
const axios = require("axios");
const Quote = require("../models/Quote");

const router = express.Router();

router.get("/random", async (req, res) => {
    try {

        const response = await axios.get(
            "https://dummyjson.com/quotes/random"
        );

        const data = response.data;

        const newQuote = new Quote({
            content: data.quote,
            author: data.author
        });

        await newQuote.save();

        res.json(newQuote);

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Error fetching quote"
        });
    }
});

router.get("/history", async (req, res) => {
    try {

        const quotes = await Quote.find()
            .sort({ createdAt: -1 });

        res.json(quotes);

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Error fetching history"
        });
    }
});

module.exports = router;