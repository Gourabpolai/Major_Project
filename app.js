
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const Listing = require("./models/listing");
const path =require("path");
const method_override = require("method-override");
const ejsmate =  require("ejs-mate");
const wrapAsync = require("./utils/wrapAsync.js");
const ExpressError = require("./utils/ExpressError.js");


let port = 8080;
const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";


app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.urlencoded({extended: true} ));
app.use(method_override("_method"));
app.engine("ejs",ejsmate);
app.use(express.static(path.join(__dirname,"/public")));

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

app.get("/listing",wrapAsync(async (req,res) => {
    const allListening =  await Listing.find({});
    res.render("listing/index.ejs",{allListening});
}));

app.get("/listing/new",(req,res) =>{
      res.render("listing/new.ejs");
});

app.get("/listing/:id",wrapAsync(async (req,res) => {
    let {id} = req.params;
    const listing =  await Listing.findById(id);
    res.render("listing/show.ejs",{listing});   
}));

app.post("/listing",wrapAsync(async (req,res,next) => {
    
          let newlisting = new Listing(req.body.listing);
     await  newlisting.save();
     res.redirect("/listing");
 
  
}));

app.get("/listing/:id/edit",wrapAsync(async (req,res)=>{
       let {id} = req.params;
    const listing =  await Listing.findById(id);
    res.render("listing/edit.ejs",{listing});
}));
app.put("/listing/:id",wrapAsync(async (req,res)=>{
    let {id} = req.params;
    await Listing.findByIdAndUpdate(id,{...req.body.listing});
    res.redirect(`/listing/${id}`);
}));

app.delete("/listing/:id",wrapAsync(async(req,res)=>{
    let {id} = req.params;
     let deletedlisting = await Listing.findByIdAndDelete(id);
     console.log(deletedlisting);
     res.redirect("/listing");
}));

app.use((req, res, next) => {
  next(new ExpressError(404, "Page not found"));
});

app.use((err,req,res,next) =>{
     const { statuscode = 500, message = 'Something went wrong' } = err;
     res.render("error.ejs" ,{message});
//    res.status(statuscode).send(message);

});
app.listen(port,(req,res) => {
    console.log("listening at 8080");
});