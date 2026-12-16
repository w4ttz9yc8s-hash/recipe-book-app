import { useState } from "react";


/*------------------ FILTERS ---------------*/
function Filter({ filterRecipes }) {

    const [isActive, setActive] = useState("All");

    const filters = ["All", "low","medium","high"]

    const handleFilterClicks = (filter) => {
        filterRecipes(filter);
        setActive(filter);
    };

    return (
        <div className="filter-container">
            <p><i className="fa-solid fa-sliders"></i> Filter</p>
            <div className="filters">
                {
                   filters.map(filter => 
                   <button
                    key={filter}
                    className={isActive === filter ? "filter-btn active" : "filter-btn"}
                    onClick={() => handleFilterClicks(filter)}
                    >
                    {filter}
                    </button>
)
                }
            </div>
        </div>
    );
}

export default Filter;
