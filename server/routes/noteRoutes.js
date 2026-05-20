const express = require("express");
const Note = require("../models/Note");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const note = new Note(req.body);

    await note.save();

    res.json(note);
  } catch (error) {
    res.status(500).json(error);
  }
});

router.get("/:email", async (req, res) => {
  try {
    const notes = await Note.find({
      userEmail: req.params.email,
    });

    res.json(notes);
  } catch (error) {
    res.status(500).json(error);
  }
});

router.delete("/:id", async (req, res) => {
  try {
    await Note.findByIdAndDelete(req.params.id);

    res.json({
      message: "Note Deleted",
    });
  } catch (error) {
    res.status(500).json(error);
  }
});

module.exports = router;