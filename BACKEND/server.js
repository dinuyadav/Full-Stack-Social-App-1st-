require("dotenv").config();
const app = require("../BACKEND/src/app");
const connectDB = require("../BACKEND/src/db/db");
require("dotenv").config();

connectDB();











app.listen(3000, () => {
    console.log("Server is running ")
})