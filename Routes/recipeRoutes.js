// routes/recipeRoutes.js
const express = require('express');
const router = express.Router();
const controller = require('../Controllers/recipeControllers');


router.get('/recipes', controller.getRecipes);
router.get('/recipe/:id', controller.getRecipe);
router.post('/newRecipe', controller.createRecipe);
//router.put('/recipe/:id', controller.updateRecipe);
router.patch('/recipe/:id', controller.patchRecipe);
router.delete('/recipe/:id', controller.deleteRecipe);


module.exports = router;


