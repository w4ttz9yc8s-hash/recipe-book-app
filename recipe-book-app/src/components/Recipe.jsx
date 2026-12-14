function Recipe({recipe}) {
    

    return (
        <div className="recipe-container">
            <img src={recipe.image} height="200px" id="recipe-image"></img>
            <h3 className="recipe-title">{recipe.name}</h3>
            <div className="recipe-info">
                <p><i class="fa-brands fa-nutritionix"></i>Calories {recipe.calories}</p>
                <p><i class="fa-solid fa-utensils"></i>Servings {recipe.servings}</p>
            </div>
            <button className="view-recipe-btn">View Recipe <i class="fa-solid fa-arrow-right"></i></button>
        </div>
        
    );
}
export default Recipe;
