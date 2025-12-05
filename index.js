import "./src/bot/bot.js"
import mongoose from "mongoose";
import { config } from "dotenv";
import "./src/bot/ismlarManosi.js"

config()

mongoose
.connect(process.env.MONGO_URI)
    .then(() =>{
        console.log("Db is connected...");
        
    })

    .catch(()=>{
        console.log("Error,Db is not connected!");
        
    })
console.log("Dastur ishga chushdi...");