
const CALORIES_PARAM = "calories";

/*------------------ FILTERS ---------------*/
function Filter({ setSearchParams, activeFilter }) {

    const filters = ["All", "low","medium","high"]

    const handleFilterClicks = (filter) => {
        const newParams = new URLSearchParams(window.location.search)
        filter === "All" ? newParams.delete(CALORIES_PARAM ) : newParams.set(CALORIES_PARAM , filter)
        setSearchParams(newParams)
    }

    return (
        <div className="filter-container">
            <p><i className="fa-solid fa-sliders"></i> Filter</p>
            <div className="filters">
                {
                    filters.map(filter =>
                        <button 
                            key={filter}
                            className={activeFilter === filter ? "filter-btn active" : "filter-btn"}
                            onClick={() => handleFilterClicks(filter)}>
                            {filter}
                        </button>
                    )
                }
            </div>
        </div>
    );
}

export default Filter;
