const express  = require('express')
const mongoose = require('mongoose')
const tasksRoutes = require('./routes/taskRoutes')

const app  = express()
const port = 3000

app.use(express.json() )

//DB connection
mongoose.connect("mongodb://localhost:27017/todo",{})


const db = mongoose.connection;
db.on('error' , ()=> {
    console.log("Connection Error!")
})
db.once('open',()=>{
    console.log("connected to DB")
})

app.use(tasksRoutes)
app.listen(port , ()=>{
     console.log("connected to port 3000")

})