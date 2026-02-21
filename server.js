require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// ✅ Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log("Connection Error:", err));

/* ==============================
   Create Schema & Model Here
================================= */

const movieSchema = new mongoose.Schema({
    title: { type: String, required: true },
    director: String,
    release_year: Number,
    genre: String,
    rating: Number
});

const Movie = mongoose.model("Movie", movieSchema);

/* ==============================
        ROUTES
================================= */

// Add Movie
app.post("/add-movie", async (req, res) => {
    try {
        const movie = new Movie(req.body);
        await movie.save();
        res.send("Movie Added Successfully");
    } catch (error) {
        res.status(500).send(error);
    }
});

// Get All Movies
app.get("/movies", async (req, res) => {
    try {
        const movies = await Movie.find();
        res.json(movies);
    } catch (error) {
        res.status(500).send(error);
    }
});

// Delete Movie
app.delete("/delete-movie/:id", async (req, res) => {
    try {
        await Movie.findByIdAndDelete(req.params.id);
        res.send("Movie Deleted Successfully");
    } catch (error) {
        res.status(500).send(error);
    }
});

// Update Movie
app.put("/update-movie/:id", async (req, res) => {
    try {
        await Movie.findByIdAndUpdate(req.params.id, req.body);
        res.send("Movie Updated Successfully");
    } catch (error) {
        res.status(500).send(error);
    }
});

// Start Server
app.listen(process.env.PORT, () => {
    console.log(`Server running at http://localhost:${process.env.PORT}`);
});