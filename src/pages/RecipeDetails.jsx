import { useParams, useNavigate } from 'react-router-dom'
import { useContext } from 'react'
import PageContainer from '../components/PageContainer'
import meals from '../data/meals'
import { ArrowLeft, Clock, Heart, Wallet } from 'lucide-react'
import SavedMealsContext from '../context/SavedMealsContext'


const RecipeDetails = () => {
    const { id } = useParams()
    const navigate = useNavigate()
    const { savedMeals, toggleSavedMeal } = useContext(SavedMealsContext)
    

    const recipe = meals.find((meal) => meal.id === Number(id))
   

    if (!recipe) {
        return (
            <main className='min-h-dvh flex items-center justify-center'>
                <p>Recipe not found</p>
            </main>
        )
    }
    
  return (
    <main className='min-h-dvh pb-10'>
        <PageContainer>

        {/*recipe image */}
        <section className='relative mt-5'>
            <div className='relative h-64 w-full overflow-hidden rounded-[20px] bg-beige'>
                <img
                    src={recipe.image}
                    alt={recipe.name}
                    className='h-full w-full object-cover'
                />
                <button
                    type='button'
                    onClick={() => navigate('/suggestions')}
                    aria-label='Go Back'
                    className='absolute left-3 top-3 flex h-11 w-11 items-center justify-center rounded-full bg-orange-50'
                >
                    <ArrowLeft size={20}/>
                </button>
                <button
                    type='button'
                    onClick={() => toggleSavedMeal(recipe.id)}
                    aria-label={
                        savedMeals.includes(recipe.id) ? `Remove ${recipe.name} from saved meals` : `Save ${recipe.name}`
                    }
                    className='absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full bg-orange-50'
                >
                    <Heart
                        size={20}
                        fill={savedMeals.includes(recipe.id) ? 'currentColor' : 'none'}
                        className={savedMeals.includes(recipe.id) ? 'text-olive' : 'text-brown'}
                    />
                </button>
            </div>
        </section>

        {/*recipe information */}
        <section className='mt-5'>
            <h1 className='font-heading text-3xl'>
                {recipe.name}
            </h1>
            <p className='mt-1 text-sm text-brown/70'>
                {recipe.description}
            </p>
            <div className='mt-4 flex flex-wrap items-center gap-3'>
                <div className='flex items-center gap-2 text-sm'>
                    <Clock size={16}/>
                    <span>{recipe.cookingTime}</span>
                </div>
                <div className='flex items-center gap-2 text-sm'>
                    <Wallet size={16}/>
                    <span>{recipe.price}</span>
                </div>

                {recipe.tags.map((tag) => (
                    <span key={tag} className='rounded-full bg-sage/30 px-3 py-1 text-xs font-medium text-olive'>
                        {tag}
                    </span>
                ))}
            </div>
        </section>

        {/*ingredients */}
        <section className='mt-7'>
            <h2 className='font-heading text-xl'>Ingredients</h2>
            <div className='mt-3 rounded-2xl border border-beige bg-[#FFF9F0] p-4'>
                <ul className='space-y-3 text-sm'>
                    {recipe.ingredients.map((ingredient, index) => (
                        <li key={index}>{ingredient}</li>
                    ))}
                </ul>
            </div>
        </section>

        {/*preparation instructions */}
        <section className='mt-6'>
            <h2 className='font-heading text-xl'>How to prepare</h2>
            <div className='mt-3 rounded-2xl border border-beige  p-4'>
                <ol className='list-decimal space-y-3 pl-5 text-sm leading-relaxed'>
                    {recipe.instructions.map((instruction, index) => (
                        <li key={index}>
                            {instruction}
                        </li>
                    ))}
                </ol>
            </div>
        </section>
        </PageContainer>
    </main>
  )
}

export default RecipeDetails