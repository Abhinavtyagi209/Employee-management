const express = require("express");
const bodyParser = require("body-parser");  
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const UserRouter  = require("./routes/User"); 
const cors = require("cors");   
const employee = require("./routes/Employee.js");
const dashboard = require("./routes/Dashboard.js");
const emp = require("./routes/EmployeeDashboard.js");
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

const cookieParser = require("cookie-parser");
app.use(cookieParser());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected" + process.env.MONGO_URI))
  .catch(err => console.log(err));

app.use(cors({origin : "http://localhost:5173", credentials : true}));

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));  
app.use(express.json());

app.use("/user",UserRouter);  
app.use("/employee", employee);
app.use("/dashboard", dashboard);
app.use("/emp", emp);



app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
}   );  