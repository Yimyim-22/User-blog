const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

require('dotenv').config();

const app = require("./app")

const{connectDB} = require("./config/db")
connectDB();

app.listen(5000, ()=>{console.log("Server running...on PORT 5000")})