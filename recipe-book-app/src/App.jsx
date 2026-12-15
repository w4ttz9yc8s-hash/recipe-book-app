
import './App.css'
import Receipes from './components/Receipes';
import recipeData from './assets/data.json'


function App() {
 return (
        <div className = "App" >
            < Receipes recipesData={recipeData}/>
        </div>
    )     
}

export default App
