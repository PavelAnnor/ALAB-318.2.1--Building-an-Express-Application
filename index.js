import express from "express";
const app = express();

import ejs from "ejs"
import games from "./data/gamesData.js"




function logReq(req,res,next){

    console.log(`${req.method} method at ${req.url}`);
    
    if(req.method==="POST")
        console.log(req.body)
    next();
}


//converts info in forms to json so i can use req.body
app.use(express.urlencoded({ extended: true }));

//logs the request method and url 
app.use(logReq);


const route1 = express.Router()

//a post and get method here
route1
  .route("/games/:type")
  .get((req, res) => {
    res.render("games.ejs", { game: games[req.params.type]});
  })
  .post( (req, res) => {
    console.log(req.body.gameName);
    res.send("Success");
  });



app.get("/songs",(req,res)=>{
    app.use(express.static("src"))
    res.render("songs.ejs")
})


app.get("/downloadImg",(req,res)=>{

    res.download(
      "./src/sun.webp",
    );
})


app.use(route1)


app.set("view engine","ejs")
app.listen(3000,()=>{
    console.log("Listening...")
})