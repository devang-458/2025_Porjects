import express, { Router } from "express";

// This will help us connect to the database
import db from "../connection.js";

// This help convert the id from string to ObjectID for the _id
import { ObjectId } from "mongodb";

const router = express.Router();

router.get("/", async (req, res) => {
  let collection = db.collection("records");
  let result = await collection.find({}).toArray();
  res.send(result).status(200);
});

router.get("/:id", async (req, res) => {
  let collection = db.collection("records");
  let query = { _id: new ObjectId(req.params.id) };
  let result = await collection.findOne(query);

  if (!result) res.send("Not Found").status(404);
  else res.send(result).status(200);
});

router.post("/", async (req, res) => {
  try {
    let newDocument = {
      task: req.body.task,
      description: req.body.description,
      completed: false,
    };
    let collection = db.collection("records");
    let result = await collection.insertOne(newDocument);
    res.send(result).status(204);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error adding record");
  }
});

router.patch("/:id", async (req, res) => {
  try {
    const query = { _id: new ObjectId(req.params.id) };
    const updates = {
      $set: {
        task: req.body.task,
        description: req.body.description,
        completed: req.body.completed,
      },
    };
    let collection = db.collection("records");
    let result = await collection.updateOne(query, updates);
    res.send(result).status(200);
  } catch (error) {
    console.error(error);
    res.send("Error updating record").status(500);
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const query = { _id: new ObjectId(req.params.id) };
    const collection = db.collection("records");
    let result = await collection.deleteOne(query);
    res.send(result).status(200);
  } catch (err) {
    console.error(err);
    res.send("Error Deleting Record").status(500);
  }
});

export default router;
