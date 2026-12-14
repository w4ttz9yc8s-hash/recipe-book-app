import { useState } from "react";
import Recipe from "./Recipe";

function Receipes({recipesData}) {
    const [recipes, setRecipes] = useState(recipesData)
    return (
        <div className="recipes-section">
            <h3 className="section-title" >All Our Recipes</h3>
            <div className="recipes-container">
                {
                    recipes.map( recipe => < Recipe recipe={recipe}/> )
                }
            </div> 
        </div>
          
    );
}
export default Receipes
