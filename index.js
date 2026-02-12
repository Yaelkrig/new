const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("🤖 היי! אני הבוט החבר שלך. חכי למה שאני עוד יודע לעשות 😈📅");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Bot is running on port", PORT);
});
