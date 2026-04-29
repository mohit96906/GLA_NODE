const express = require('express');
const app = express();

const db = require("./models/db");


app.set('view engine', 'ejs');
db();
require("dotenv").config();

app.get('/home' , (req,res)=>{
    res.render('home');
})

app.use(express.json());



const userRoutes = require('./routes/userRoutes');  
// const employeeRoutes = require('./routes/employeeRote');
const authRoutes = require("./routes/authRoutes");



app.use('/', userRoutes);
// app.use('/emp',employeeRoutes);

app.use("/api" , authRoutes);

module.exports = app;





//   21/03/26



// const userRoute = require("./routes/practiceRoute");
// const userRouter = require("./routes/userRoutes")

// app.use(express.json());

// app.use("/" , userRoute);
// app.use("/user" , userRouter);


// module.exports = app;





