const express = require("express");

const app = express();

app.get("/user/:id", (req, res) => {
  try {
    res.status(200).json({
      id: req.params.id,
      name: "Deeksha",
      role: "Developer",
    });
  } catch (error) {
    res.status(500).json({
        message:"internal server error"
    })
  }
});

app.listen(3001, () => {
  console.log("User Service running on port 3001");
});
