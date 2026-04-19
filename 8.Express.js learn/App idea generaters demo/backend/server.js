import express from "express";
import OpenAI from "openai";
import * as dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
dotenv.config();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
import cors from "cors";

const app = express();

//PORT
const PORT = process.env.PORT || 8080;
//authenticate with openAI
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

//pass incoming data
app.use(express.json());
app.use(cors());

//Route:generate app idea
app.post("/generate", async (req, res) => {
  try {
    //Extract the custom prompt from the request body
    const { customPrompt } = req.body;

    //validations
    if (!customPrompt || !customPrompt.trim()) {
      // return 400
      return res.status(400).json({
        success: false,
        error: "please provide a prompt",
      });
    }

    //build the complete prompt by adding structure instructions
    const prompt = `${customPrompt}
     please provide a comprehensive app idea with the following details 
     1.App Name (Creative and catchy)
     2.one-line Description
     3.Traget Audience
     4.Core Features (list 3-5 key features)
     5.Unique  value proposition
     6.Monetization strategy 
     7.Technology stack suggestion
     
     formate the response in a clear, structured way.
     
     `;
    //call openAi API to generate the app idea
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "You are a creative product manager and entrepreneur who generates innovative app ideas.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.9,
      max_tokens: 1000,
    });
    const idea = response.choices[0].message.content;
    res.json({
      success: true,
      idea,
    });
 } catch (error) {
  console.error("FULL ERROR:", error); // 👈 ADD THIS
  return res.status(500).json({
    success: false,
    error: error.message,
  });
}
});

//start the server
app.listen(PORT, () => {
  console.log(`runing on 8080`);
});
