const expresss = require('express') //we use express for routing and mapping
const router = expresss.Router() //mapping routes to methods
const {
    getAllRecipes,
    getOneRecipes,
    createRecipe
} = require ('../Controllers/recipeControllers')

router.get('/', (req,res) =>{ // we have used routes on server.js to find this
    res.send("Recipe API is online")
})

router.get('/recipes',getAllRecipes);
router.get('/recipe/:id', getOneRecipes);
router.post('/new', createRecipe);

module.exports = router
