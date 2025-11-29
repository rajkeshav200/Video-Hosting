import dotenv from "dotenv";
dotenv.config();
//console.log("DEBUG all env keys loaded:", Object.keys(process.env));
import connectDB from "./db/index.db.js"
import app from "./app.js"


//const app = express();

connectDB()
.then(() => {
    app.listen(process.env.PORT || 8000, () => {
        console.log(`app is listening on port ${process.env.PORT}`)
    })
})
.catch((error)=>{
    console.log("failed to connect",error)
})