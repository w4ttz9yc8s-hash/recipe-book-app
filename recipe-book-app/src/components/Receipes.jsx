import Recipe from "./Recipe";
import Filter from "./Filter";
import { useSearchParams } from "react-router-dom";


const LOW_CALORIES = 350
const MEDIUM_CALORIES = 750

/*------------------ RECIPES CONTAINER ---------------*/
function Receipes({recipesData}) {

    const [searchParams, setSearchParams] = useSearchParams()
    const activeFilter  = searchParams.get("calories") || "All"

    const filters = {
        low: recipe => recipe.calories < LOW_CALORIES,
        medium: recipe => recipe.calories >= LOW_CALORIES && recipe.calories < MEDIUM_CALORIES ,
        high: recipe => recipe.calories >= MEDIUM_CALORIES
    }

    const filteredRecipes = activeFilter === "All" ? recipesData : recipesData.filter(filters[activeFilter])
    
    return (
        <div className="recipes-section">
            <h3 className="section-title" >All Our Recipes</h3>
            < Filter  setSearchParams={setSearchParams} activeFilter={activeFilter}/>
            <div className="recipes-container">
                {
                    filteredRecipes.map( recipe => < Recipe key={recipe.id} recipe={recipe}/> )
                }
            </div> 
        </div>
          
    );
}
export default Receipes
