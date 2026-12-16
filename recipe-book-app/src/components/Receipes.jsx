import { useState } from "react";
import Recipe from "./Recipe";
import Filter from "./Filter";
import List from "./Lists";

/*------------------ RECIPES CONTAINER ---------------*/
function Receipes({recipesData}) {
    const [filteredRecipes, setFilteredRecipes] = useState(recipesData)
    const [recipes, setRecipes] = useState(recipesData)

    const filters = {
        low: recipe => recipe.calories < 350,
        medium: recipe => recipe.calories >= 350 && recipe.calories < 750,
        high: recipe => recipe.calories >= 750
    }

    const filterRecipes = (filter) => {
        setFilteredRecipes(filter === "All" ? recipes : recipes.filter(filters[filter]))
    }

     const handleDelete = (id) => {
    const updatedRecipes = recipes.filter(recipe => recipe.id !== id)

    setRecipes(updatedRecipes)
    setFilteredRecipes(updatedRecipes)
}

    return (
        <div className="recipes-section">
            <h3 className="section-title" >All Our Recipes</h3>
            < Filter filterRecipes = {filterRecipes}/>
            <List 
            recipes={filteredRecipes}
            handleDelete={handleDelete}
            />
        </div>
          
    );
}
export default Receipes
