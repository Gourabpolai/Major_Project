const mongoose = require("mongoose");
const initdata =require("./data.js");
const Listening = require("../models/listing.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";


main().then((res) =>{
    console.log("connected to wanderlust");
})
.catch((err)=>{
    console.log(err);
});

async function main() {
    await mongoose.connect(MONGO_URL);
    
}

const initDB = async ()=>{
    await Listening.deleteMany({});
    await Listening.insertMany(initdata.data);
    console.log("data was initialised");
};

initDB();