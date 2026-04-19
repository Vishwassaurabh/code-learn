import "dotenv/config";
import express from "express";
import fetch from "node-fetch";

const app = express();
const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.render("index", { corrected: "", originalText: "" });
});

//main logic route
app.post("/correct", async (req, res) => {
  const text = req.body.text.trim();
  if (!text) {
    res.render("index", {
      corrected: "please enter some text to correct",
      originalText: text,
    });
  }
  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENAI_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: "you are a helpful assistant" },
          {
            role: "user",
            content: `correct the following text ${text}`,
          },
        ],
        max_tokens: 100,
        n: 1,
        stop: null,
        temperature: 1,
      }),
    });
    if (!response.ok) {
      res.render("index", {
        corrected: "Error. please try again.",
        originalText: text,
      });
    }
    const data = await response.json();
    const correctedText = data.choices[0].messages.content;
    res.render("index", {
      corrected: correctedText,
      originalText: text,
    });
  } catch (error) {}
});


//Start the server
app.listen(PORT, () => {
  console.log(`server started on PORT ${PORT}`);
});
