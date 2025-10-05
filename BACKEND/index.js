const express = require('express')
const app = express();

app.use(express.json())

app.get("/signup", (req,res)=>{
    const name = req.query.name
    res.status(200).json("wow your name is " + name)
})

app.listen(3000)