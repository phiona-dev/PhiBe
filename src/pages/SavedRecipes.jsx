import { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import SavedMealsContext from '../context/SavedMealsContext'
import PageContainer from '../components/PageContainer'
import BottomNavigation from '../components/BottomNavigation'
import Header from '../components/Header'
import meals from '../data/meals'
import { Heart } from 'lucide-react'

const SavedRecipes = () => {

    const { savedMeals, toggleSavedMeal } = useContext(SavedMealsContext)

    const navigate = useNavigate()

    const savedRecipeDetails = meals.filter((meal) => savedMeals.includes(meal.id))

  return (
    <main className='min-h-dvh pb-28'>
        <PageContainer>
            <Header title='Saved Recipes'/>

            {/*saved recipes count */}
            <p className='mt-2 text-sm text-brown/70'>
                {savedRecipeDetails.length} {' '}
                {savedRecipeDetails.length === 1 ? 'saved recipe' : 'saved recipes'}
            </p>

            {/*recipe cards */}
            <section className='mt-8 grid grid-cols-3 gap-4'>
                {savedRecipeDetails.length === 0 ? (
                    <div className='col-span-2 flex flex-col items-center py-12 text-center'>
                        <Heart size={32} className='mb-4 text-sage'/>
                        <h2 className='font-heading text-xl'>
                            No saved meals yet
                        </h2>
                        <p className='mt-2 text-sm text-brown/70'>
                            Your favourite meals will appear here when you save them.
                        </p>
                    </div>
                ) : (savedRecipeDetails.map((meal) => (
                    <article
                        key={meal.id}
                        className='overflow-hidden rounded-2xl border border-beige'
                    >
                        <img
                            src={meal.image}
                            alt={meal.name}
                            className='h-40 w-full object-cover'
                        />

                        <button
                            type='button'
                            onClick={() => toggleSavedMeal(meal.id)}
                            aria-label={`Remove ${meal.name} from saved meals`}
                            className='flex h-9 w-9 items-center justify-center rounded-full text-olive transition-colors hover:bg-beige'
                        >
                            <Heart
                                size={20}
                                fill='currentColor'
                            />
                        </button>

                        <div className='px-3 py-3'>
                            <h2 onClick={() => navigate(`/recipe/${meal.id}`)}  className=' cursor-pointer font-heading text-lg'>
                                {meal.name}
                            </h2>
                        </div>
                    </article>
                ))
                )}
            </section>
            {/*explore more recipes */}
            <div className='mt-10 flex justify-center'>
                <button
                    type='button'
                    onClick={() => navigate('/suggestions')}
                    className='text-sm font-medium underline'
                >
                    Explore more recipes
                </button>
            </div>
        </PageContainer>
        <BottomNavigation/>
    </main>
  )
}

export default SavedRecipes