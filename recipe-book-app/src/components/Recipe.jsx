
/*------------------ RECIPE CARD ---------------*/

function Recipe({recipe, handleDelete}) {
    return (
        <div className="recipe-container">
            <img src={recipe.image} height="200px" id="recipe-image"></img>
            <h3 className="recipe-title">{recipe.name}</h3>
            <div className="recipe-info">
                <p><i className="fa-brands fa-nutritionix"></i>Calories {recipe.calories}</p>
                <p><i className="fa-solid fa-utensils"></i>Servings {recipe.servings}</p>
            </div>
            <button className="view-recipe-btn">View Recipe <i className="fa-solid fa-arrow-right"></i></button>
            <button onClick={() => handleDelete(recipe.id)}>Delete</button>
        </div>
        
    );
}
export default Recipe;
