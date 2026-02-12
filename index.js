const express = require("express");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.urlencoded({ extended: false }));

app.post("/whatsapp", (req, res) => {
  const incomingMsg = req.body.Body || "";

  let reply = "לא הבנתי… אבל זה בטח חשוב 😄";

  if (incomingMsg.includes("שלום")) {
    reply = "היייי 👋 אני הבוט החבר שלך. בואי נסדר לך את החיים 😈📅";
  }

  res.set("Content-Type", "text/xml");
  res.send(`
    <Response>
      <Message>${reply}</Message>
    </Response>
  `);
});

app.get("/", (req, res) => {
  res.send("🤖 הבוט החבר שלך חי ונושם!");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("WhatsApp bot running on port", PORT);
});
