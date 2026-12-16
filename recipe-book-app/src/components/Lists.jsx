
import Recipe from "./Recipe";

function List({ recipes, handleDelete }) {
    return (
        <div className="recipes-container">
            {
                recipes.map(recipe =>
                    <Recipe
                        key={recipe.id}
                        recipe={recipe}
                        handleDelete={handleDelete}
                    />
                )
            }
        </div>
    );
}

export default List;
