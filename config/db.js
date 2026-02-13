const mongoose = require("mongoose");

const conn_str = process.env.DB_URL;

mongoose.connect(conn_str).then((res)=>{
    console.log("DB connection Successful");
    
}).catch((err)=>{
    console.log("DB connection Failed");
    
})