const pool = require("../Models/db");

async function  getAllRecipes(){
    const result = await pool.query('SELECT * FROM recipes ORDER BY id')
    return result.rows
}

async function getRecipeById(id){
    const result = await pool.query(
        'SELECT * FROM recipes WHERE id = $1',
        [id]
    );
    return result.rows[0] || null;
}


async function createRecipe(data) {
    const result = await pool.query(
      `INSERT INTO recipes (title, ingredients, instructions)
       VALUES ($1, $2, $3) RETURNING *`,
      [data.title, data.ingredients, data.instructions]
    );
    return result.rows[0];
   }
   
   
   async function updateRecipe(id, data) {
    const result = await pool.query(
      `UPDATE recipes
       SET title = $1, ingredients = $2, instructions = $3
       WHERE id = $4 RETURNING *`,
      [data.title, data.ingredients, data.instructions, id]
    );
    return result.rows[0] || null;
   }
   
   
   async function patchRecipe(id, data) {
    const existing = await getRecipeById(id);
    if (!existing) return null;
   
    const updated = {
      title: data.title ?? existing.title,
      ingredients: data.ingredients ?? existing.ingredients,
      instructions: data.instructions ?? existing.instructions
    };
   
    return updateRecipe(id, updated);
   }
   

   async function deleteRecipe(id) {
    const result = await pool.query(
      `DELETE FROM recipes WHERE id = $1 RETURNING *`,
      [id]
    );
    return result.rows[0] || null;
   }
   
   module.exports = {
    getAllRecipes,
    getRecipeById,
    createRecipe,
    updateRecipe,
    patchRecipe,
    deleteRecipe
   };
   
   
         




