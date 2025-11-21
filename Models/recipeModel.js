//simple in-memory(db inside code) 'database'
const db ={
    nextID: 3, //for posting new recipe
    //we use this as incrementor for new recipes
    recipes: [
        {
            id: 1, //id is param/parameter
            title: 'Spaghetti Bolongese',
            ingredients: ['Spaghetti', 'Mince meat', 'Tomato', 'Onion', 'Garlic'],
            instructions: ['Boil pasta. Cook, cook beef with onion and garlic and sauce.'],
        },
        {
            id: 2,
            title: 'Grilled Cheese sandwich',
            ingredients: ['Bread', 'Cheese','Butter'],
            instructions: ['Butter bread, add cheese, grill till golden.']
        },

        
    ]
}

module.exports = db; //export module to be used by other classes
//that is how we export stuff using function name