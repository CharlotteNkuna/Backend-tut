const express = require('express');
const app = express()
const port = 3000
const recipeRoutes= require('./routes/recipeRoutes')
app.use(express.json())
//fetch method, with  a root path to test / proof server is working
app.get('/', (req, res)=> {
   res.send("Server is online")
}) 


//call and initialise routes
app.use('/v1', recipeRoutes)




//Lets put our server Online
app.listen(port,() =>{
   console.log(`Server running on http://localhost:${port}` )
} )






