require('dotenv').config();
const express = require("express");
const cors = require('cors');
require('./config/db');
const router = require('./routing/routes');

const server = express();

server.use(cors());
server.use(express.json());
server.use(router);

const PORT = 3000;

server.listen(PORT, ()=>{
    console.log(`TMS Server is running on PORT ${PORT}`);
})

server.get('/', (req, res) => {
    res.status(200).send("Welcome to TMS server!!")
})

