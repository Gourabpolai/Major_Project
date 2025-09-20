
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const Listing = require("./models/listing");
const path =require("path");
let port = 8080;
const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.urlencoded({extended: true} ));

main().then((res) =>{
    console.log("connected to wanderlust");
})
.catch((err)=>{
    console.log(err);
});

async function main() {
    await mongoose.connect(MONGO_URL);
    
}
app.get("/",(req,res)=>{
    res.send("root is working");
});

app.get("/listing",async (req,res) => {
    const allListening =  await Listing.find({});
    res.render("listing/index.ejs",{allListening});
});

app.get("/listing/new",(req,res) =>{
      res.render("listing/new.ejs");
});

app.get("/listing/:id",async (req,res) => {
    let {id} = req.params;
    const listing =  await Listing.findById(id);
    res.render("listing/show.ejs",{listing});   
});

app.post("/listing",async (req,res) => {
    let newlisting = new Listing(req.body.listing);
     await  newlisting.save();
     res.redirect("/listing");
});


app.listen(port,(req,res) => {
    console.log("listening at 8080");
});