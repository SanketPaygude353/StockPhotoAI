import React, { useState } from "react";

function RecipeGenerator(){
    const [ingreDients, setIngreDients] = useState('');
    const [cuisine, setCuisine] = useState('any');
    const [dietryRestrictions, setDietryRestrictions] = useState('');
    const [recipe, setRecipe] = useState('');


    const createRecipe = async()=>{
          try{

            const response = await fetch(`http://localhost:8080/recipe-creator?ingreDients=${ingreDients}&cuisine=${cuisine}&dietaryRestrictions=${dietryRestrictions}`)
            const data = await response.text();
            console.log(data);
            setRecipe(data);

        }catch(error){
            console.log("Error generating Recipe", error);
        }
    }

    return(
        <div>
             <h2>Create a Recipe</h2>
             <input 
             type="text" 
             value={ingreDients} 
             onChange={(e)=> setIngreDients(e.target.value)} 
             placeholder="Enter Ingredients" />

             <input 
             type="text" 
             value={cuisine} 
             onChange={(e)=> setCuisine(e.target.value)} 
             placeholder="Enter Cuisine" />

             <input 
             type="text" 
             value={dietryRestrictions} 
             onChange={(e)=> setDietryRestrictions(e.target.value)} 
             placeholder="Enter DietryRestrictions" />

             <button onClick={createRecipe}>Create Recipe</button>

             <div className="output">
                <pre className="recipe-text">{recipe}</pre>
             </div>

        </div>
    );
}

export default RecipeGenerator;