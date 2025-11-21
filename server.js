//instead of import, we use require
const express = require('express') //creating variable that represent express
//intialize express
const app = express();
//specify the port
const port = 3000;
const recipeRoutes = require('./Routes/recipeRoutes')
app.use(express.json())

//creating a fetch method, with a root path ('/') to test/proof server is working
app.get('/', (req,res) =>{
    res.send("Server online")
})

//call and initialize routes
//for combining our endpoints - testing to see if they are working
app.use('/v1', recipeRoutes) 

//lets put our server online to see if its running
app.listen(port, () =>{
    console.log(`Server running on http://localhost:${port}`)
})