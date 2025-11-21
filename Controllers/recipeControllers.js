//file for methods.

//create CRUD methods
const db = require ('../Models/recipeModel')

//GET all recipe
function getAllRecipes(req, res) {
    res.json(db.recipes)
}

//GET one recipe by ID - we will use params
function getOneRecipes(req, res){
    const id = Number (req.params.id) //get id value as parameters
    const recipe = db.recipes
    .find(r => r.id === id)
    //exeption if we can't find them by ID
    if(! recipe) {
        return res.
        status(404).json({message: 'Recipe not found'})
    }
    res.json(recipe)
}

//POST for creating a new recipe
function createRecipe(req,res){
    const{title, ingredients, instructions} = req.body
    if (!title || !instructions || !ingredients) {
        return res
        .status(404)
        .json({message: 'All details are required'})
    }

    const newRecipe = {
        id: db.nextID++ ,//increament to create create new id for new recipes
        title,
        ingredients,
        instructions
    }
    db.recipes.push(newRecipe);
    res.status(201).json(newRecipe)
}
//exporting functions so that they can be mapped
module.exports ={
    getAllRecipes,
    getOneRecipes,
    createRecipe
}