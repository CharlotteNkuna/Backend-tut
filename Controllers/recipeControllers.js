// controllers/recipeController.js
const Model = require('../Models/recipeModel');


module.exports = {
 async getRecipes(req, res) {
   res.json(await Model.getAllRecipes());
 },


 async getRecipe(req, res) {
   const recipe = await Model.getRecipeById(Number(req.params.id));
   recipe ? res.json(recipe) : res.status(404).json({ message: 'Not found' });
 },


 async createRecipe(req, res) {
   const { title, ingredients, instructions } = req.body;
   if (!title || !ingredients || !instructions)
     return res.status(400).json({ message: "Missing fields" });


   const recipe = await Model.createRecipe({ title, ingredients, instructions });
   res.status(201).json(recipe);
},

async patchRecipe(req, res) {
    const updated = await Model.patchRecipe(Number(req.params.id), req.body);
    updated ? res.json(updated) : res.status(404).json({ message: 'Not found' });
  },
 
 
  async deleteRecipe(req, res) {
    const deleted = await Model.deleteRecipe(Number(req.params.id));
    deleted
      ? res.json({ message: 'Deleted', recipe: deleted })
      : res.status(404).json({ message: 'Not found' });
  }
 };
 
