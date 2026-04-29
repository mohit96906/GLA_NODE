// const EmployeesModel  = require("../models/EmployeeModel");

// exports.createEmployee = (req ,res)=>{
//     const department = ["IT" ,"HR" ,"FINANCE" ,"SALES"];
//     const data = [];
//     for (let i=1;i<=120;i++){
//         data.push({
              
//               id:i,
//               name:"user"+i,
//               department:department[i%4],
//               salary:Math.floor(Math.random()*100000)+30000,
//               age:Math.floor(Math.random()*40)+20

//         }

//         );
//     }

//     EmployeesModel.insertMany(data).then(()=>{
//         res.json({
//             message:"Employee data inserted successfully"
//         })
//     }).catch((err)=>{
//         res.json({
//             message:"Error inserting employee data",
//             error:err.message
//         })
//     })
// }

// exports.aggSample =  async(req ,res)=>{

//     const aggregateData = await  EmployeesModel.aggregate([
//         // {
//         //    $project:{department:1}
//         // },
//         // {
//         //     $group:{_id:"$department" ,count:{$sum:1}}
//         // },
//         // {
//         //     $sort:{_id:-1 }
//         // },

//         $group: {
//             _id: "$department",
//             highestSalary: { $max: "$salary" }
//         }
//     },
//     {
//         $sort: { highestSalary: -1 } // highest first
//     }
// ]);
    
    

//     res.json(aggregateData)

// }