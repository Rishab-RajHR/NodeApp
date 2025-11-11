const express = require('express');

const app = express();

app.get("/", (req, res)=> {
    res.json(
      [
         {
            id: 1,
            employeeName: "Alex",
            employeeSalary: 60000,
         },
         {
            id: 2,
            employeeName: "Basil",
            employeeSalary: 50000,
         },
         {
            id: 3,
            employeeName: "Tovino",
            employeeSalary: 40000,
         },
      ]
    )
})

app.listen(4000, () => {
     console.log("App is running on Port No: 4000")
})