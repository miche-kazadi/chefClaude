import reactmarkdown from 'react-markdown';
import { useState } from 'react';
import CladeRecipe from './clauderecipe';
import IngredientList from './ingrediantlist';

export default function Main() {
  const [ingredients, setIngredients] = useState([
    "all the main spices", 
    "pasta", 
    "ground beef",      
    "tomato paste"
  ]);
  const [recipeShow, setRecipeShow] = useState(false);

  function toggleRecipeShown() {
    setRecipeShow(prevShown => !prevShown);
  }

  function addIngredient(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newIngredient = formData.get('ingredient').trim();

    if (newIngredient !== '') {
      setIngredients(prev => [...prev, newIngredient]);
      e.target.reset();
    }
  }

  return (
    <main>
      <form onSubmit={addIngredient} className="add-ingredient-form">
        <input
          type="text"
          placeholder="e.g. oregano"
          aria-label="Add Ingredient"
          name="ingredient"
        />
        <button type="submit">Add Ingredient</button>
      </form>

      {ingredients.length > 0 && (
        <IngredientList
          ingredients={ingredients}
          toggleRecipeShown={toggleRecipeShown}
        />
      )}
    <reactmarkdown>
        {recipeShow && <CladeRecipe />}
    </reactmarkdown>
    </main>
  );
}
