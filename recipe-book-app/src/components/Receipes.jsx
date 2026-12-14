import { useState } from "react";
import Recipe from "./Recipe";
import Filter from "./Filter";

/*------------------ RECIPES CONTAINER ---------------*/
function Receipes({recipesData}) {
    const [filteredRecipes, setFilteredRecipes] = useState(recipesData)

    const filters = {
        low: recipe => recipe.calories < 350,
        medium: recipe => recipe.calories >= 350 && recipe.calories < 750,
        high: recipe => recipe.calories >= 750
    }

    const filterRecipes = (filter) => {
        setFilteredRecipes(filter === "All" ? recipesData : recipesData.filter(filters[filter]))
    }

    return (
        <div className="recipes-section">
            <h3 className="section-title" >All Our Recipes</h3>
            < Filter filterRecipes = {filterRecipes}/>
            <div className="recipes-container">
                {
                    filteredRecipes.map( recipe => < Recipe key={recipe.id} recipe={recipe}/> )
                }
            </div> 
        </div>
          
    );
}
export default Receipes
