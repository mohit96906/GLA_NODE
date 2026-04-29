// // // // // // // const fetchData = new Promise((resolve , reject)=>{
// // // // // // //     let success  = false;
// // // // // // //     if(success){
// // // // // // //     resolve("DATA fetch");
// // // // // // //     }
// // // // // // //     else{
// // // // // // //         reject("No ----- Found");
// // // // // // //     }
    
    
// // // // // // // });

// // // // // // // fetchData
// // // // // // // .then ((message)=>{
// // // // // // //     console.log("message--" ,message);
    
// // // // // // // })

// // // // // // // .catch((err)=>{
// // // // // // //     console.log("err" , err);
    
// // // // // // // });





// // // // // // // const value = ()=> 5;
// // // // // // // const value1 = ()=> (5);
// // // // // // // const newValue = ()=> {return 5};



// // // // // // const sample =async ()=>{
// // // // // //     console.log("started");
// // // // // //    const a =  fetch('https://jsonplaceholder.typicode.com/todos/1')
// // // // // //       .then(response => response.json(),
// // // // // //     );

// // // // // //     const b = fetch('https://jsonplaceholder.typicode.com/todos/1')
// // // // // //       .then(response => response.json(),
// // // // // //     );

// // // // // //     const res1  = await a;
// // // // // //     console.log("🚀 ~ sample ~ res1:", res1);
// // // // // //     const res2 = await b;
// // // // // //     console.log("🚀 ~ sample ~ res2:", res2)
    
// // // // // //    console.log("sample ended");
   
    
      
    
// // // // // // };

// // // // // // console.log("1");



// // // // // // sample();

// // // // // // console.log("2");



// // // // // // const [, , type, value1, value2] = process.argv;
// // // // // // if(type=="add"){
// // // // // //     console.log("🚀 ~ add:", value1+value2)
    
// // // // // // }
// // // // // // else {
// // // // // //     console.log("🚀 ~ mul:", value1*value2  )
    
// // // // // //

// // // // // import http from "http";


// // // // // const server =http.createServer((req , res)=>{
// // // // //     const requesrURL = req.url;
// // // // //     console.log("🚀 ~ req.url:", req.url)
// // // // //    if(req.url==="/prediction"){
// // // // //     res.end("PRINCE is Father of Abhishek");
    
// // // // //    }

// // // // //    if(req.url==="/aboutme"){
// // // // //       res.end(" I am father of Prince");
// // // // //    }
// // // // // })

// // // // // server.listen(3000);






// // // // const http  = require("http");
// // // // const fs = require("fs");
// // // // const path = require("path");
// // // // const url = require("url");


// // // // const PORT  = 3000;


// // // // const logFilePath = path.join(__dirname, "request.log");

// // // // function logRequest(req){
// // // //    const parsedURL = url.parse(req.url ,true);

// // // //    const logEntry = `Route: ${parsedURL.pathname} | Method:${req.method} | Time: ${new Date().toISOString()}\n`;

// // // //    fs.appendFile(logFilePath , logEntry ,(err)=>{
// // // //       if(err){
// // // //          console.error("Error writing log" ,err);
// // // //       }
// // // //    });
// // // // }


// // // // const server = http.createServer((req,res)=>{
          
// // // //        logRequest(req);
// // // //        const parsedURL = url.parse(req.url ,true);
// // // //        const route = parsedURL.pathname;
// // // //        if(route==='/'){
// // // //          res.writeHead(200,{"Content-type":"text/plain"});
// // // //          res.end("Welcome to My home page")
// // // //        }
// // // //        else if(route==='/about'){
// // // //                res.writeHead(200 , {"Content-type": "text/plan"});
// // // //                res.end("This is Aboout Page")
// // // //        }
// // // //        else if(route==='/contact'){
// // // //         es.writeHead(200, { "Content-Type": "text/plain" });
// // // //         res.end("This is the Contact Page");

// // // //     } else {
// // // //         res.writeHead(404, { "Content-Type": "text/plain" });
// // // //         res.end("404 - Page Not Found");
// // // //     }
// // // // });

// // // // server.listen(PORT, () => {
// // // //     console.log(`Server running at http://localhost:${PORT}`);
// // // // });


// // // const http = require("http");
// // // const fs = require("fs");
// // // const path = require("path");
// // // const url = require("url");

// // // const PORT = 3000;

// // // // file path for notes.txt
// // // const filePath = path.join(__dirname, "notes.txt");

// // // const server = http.createServer((req, res) => {

// // //     const parsedUrl = url.parse(req.url, true);
// // //     const pathname = parsedUrl.pathname;

// // //     // 1️⃣ Add Note
// // //     if (req.method === "GET" && pathname === "/add") {

// // //         const note = parsedUrl.query.note;

// // //         if (!note) {
// // //             res.writeHead(400, { "Content-Type": "text/plain" });
// // //             res.end("400 Bad Request: Note parameter missing");
// // //             return;
// // //         }

// // //         fs.appendFile(filePath, note + "\n", (err) => {
// // //             if (err) {
// // //                 res.writeHead(500);
// // //                 res.end("Server Error");
// // //                 return;
// // //             }

// // //             res.writeHead(200, { "Content-Type": "text/plain" });
// // //             res.end("Note Added Successfully");
// // //         });
// // //     }

// // //     // 2️⃣ Get All Notes
// // //     else if (req.method === "GET" && pathname === "/notes") {

// // //         fs.readFile(filePath, "utf8", (err, data) => {

// // //             if (err || data.trim() === "") {
// // //                 res.writeHead(200, { "Content-Type": "text/plain" });
// // //                 res.end("No Notes Found");
// // //                 return;
// // //             }

// // //             res.writeHead(200, { "Content-Type": "text/plain" });
// // //             res.end(data);
// // //         });
// // //     }

// // //     // 3️⃣ Clear Notes
// // //     else if (req.method === "GET" && pathname === "/clear") {

// // //         fs.writeFile(filePath, "", (err) => {
// // //             if (err) {
// // //                 res.writeHead(500);
// // //                 res.end("Server Error");
// // //                 return;
// // //             }

// // //             res.writeHead(200, { "Content-Type": "text/plain" });
// // //             res.end("All Notes Deleted");
// // //         });
// // //     }

// // //     // 4️⃣ 404 Route
// // //     else {
// // //         res.writeHead(404, { "Content-Type": "text/plain" });
// // //         res.end("404 Not Found");
// // //     }

// // // });

// // // server.listen(PORT, () => {
// // //     console.log(`Server running at http://localhost:${PORT}`);
// // // });





// // const http = require("http");
// // const fs = require("fs");
// // const path = require("path");
// // const url = require("url");

// // const PORT = 3000;

// // const visitFile = path.join(__dirname, "visits.txt");
// // const logFile = path.join(__dirname, "logs.txt");

// // function logRequest(method, requestUrl) {
// //     const time = new Date().toISOString().replace("T", " ").split(".")[0];
// //     const log = `[${time}] ${method} ${requestUrl}\n`;

// //     fs.appendFile(logFile, log, (err) => {
// //         if (err) console.log("Log error:", err);
// //     });
// // }

// // const server = http.createServer((req, res) => {

// //     const parsedUrl = url.parse(req.url, true);
// //     const pathname = parsedUrl.pathname;

// //     // log every request
// //     logRequest(req.method, req.url);

// //     // 1️⃣ /visit
// //     if (req.method === "GET" && pathname === "/visit") {

// //         fs.readFile(visitFile, "utf8", (err, data) => {

// //             let count = 0;

// //             if (!err && data) {
// //                 count = parseInt(data);
// //             }

// //             count++;

// //             fs.writeFile(visitFile, count.toString(), (err) => {
// //                 if (err) {
// //                     res.writeHead(500);
// //                     res.end("Server Error");
// //                     return;
// //                 }

// //                 res.writeHead(200, { "Content-Type": "text/plain" });
// //                 res.end(`Visit Count: ${count}`);
// //             });

// //         });
// //     }

// //     // 2️⃣ /count
// //     else if (req.method === "GET" && pathname === "/count") {

// //         fs.readFile(visitFile, "utf8", (err, data) => {

// //             if (err) {
// //                 res.writeHead(200, { "Content-Type": "text/plain" });
// //                 res.end("No Visits Recorded");
// //                 return;
// //             }

// //             res.writeHead(200, { "Content-Type": "text/plain" });
// //             res.end(`Total Visits: ${data}`);
// //         });
// //     }

// //     // 3️⃣ /reset
// //     else if (req.method === "GET" && pathname === "/reset") {

// //         fs.writeFile(visitFile, "0", (err) => {
// //             if (err) {
// //                 res.writeHead(500);
// //                 res.end("Server Error");
// //                 return;
// //             }

// //             res.writeHead(200, { "Content-Type": "text/plain" });
// //             res.end("Visit Counter Reset Successfully");
// //         });
// //     }

// //     // 4️⃣ 404
// //     else {
// //         res.writeHead(404, { "Content-Type": "text/plain" });
// //         res.end("404 Route Not Found");
// //     }

// // });

// // server.listen(PORT, () => {
// //     console.log(`Server running at http://localhost:${PORT}`);
// // });


























// const fs=  require("fs");


// fs.writeFile("file.txt" ," Jai SHREE RAM" , (err)=>{
//     if(err){
//         throw new err;
//     }
//     console.log("File create succesfully");
    
// });

// fs.readFile("file.txt" ,"utf8",(err,data)=>{
//     if(err){
//         console.log(err);
        
//     }
//     console.log("file data" ,data);
    
// })

// fs.rename("file.txt" ,"prince.txt" ,(err)=>{
//     if(err){
//         throw new err;
//     }
//     console.log("renema file");
    
// })



// const fs = require('fs');

// fs.writeFile("ram.txt" ,"JAI SHREE RAM\n" ,(err)=>{
//     if(err){
//         throw err;
//     }
//     console.log("file created ");
    
// });


// fs.appendFile("ram.txt" , "The new Dta\n" ,(data ,err)=>{
//     if(err){
//         throw err;
//     }
//     console.log("data append");
    
// })

// fs.unlink("ram.txt" ,(err)=>{
//     if(err){
//         throw err;
//     }
//     console.log("unlink");
    
// })



const express = require("express");

const app = express();

app.use("/" ,(req ,res)=>{
    res.json({
        message:"JAI SHREE RAM",
        status:200,
    });
});

app.get("/home/:uid",(req,res)=>{
    
})

app.listen(3000, ()=>{
    console.log("Server is running");
    
})










