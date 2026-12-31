import { useNavigate } from "react-router-dom"
import { useState } from 'react'
import PageContainer from "../components/PageContainer"
import BottomNavigation from "../components/BottomNavigation"
import Header from '../components/Header'
import { Heart, Search, SlidersHorizontal } from "lucide-react"

const meals = [
    {
        id: 1,
        name: 'Beef Pilau',
        cookingTime: '1 hour',
        image: '/images/pilau.png',
        tags: ['High Protein', 'Filling']
    },
    {
        id: 2,
        name: 'Biryani and Chicken',
        cookingTime: '1 hour',
        image: '/images/Biryani&chicken.jpg',
        tags: ['High Protein', 'Filling']
    },
    {
        id: 3,
        name: 'Chapo Beans',
        cookingTime: '10 mins',
        image: '/images/chapo-beans.png',
        tags: ['High Protein', 'Quick']
    },
    {
        id: 4,
        name: 'Cake',
        cookingTime: '0 min',
        image: '/images/cake.jpg',
        tags: ['Sugar', 'Dessert']
    }
]

const quickFilters = ['All', 'Quick Meals', 'High Protein', 'Filling', 'Desserts']
    
const filterGroups = [
    {
        title: 'Cooking Time',
        options: ['Under 15 mins', 'Under 30 mins', 'Under 1 hour']
    },
    {
        title: "Meal Category",
        options: ['Breakfast', 'Lunch', 'Dinner', 'Snacks', 'Dessert']
    },
    {
        title: 'Dietary Preference',
        options: ['High Protein', 'Healthy', 'Vegeterian']
    }
]


const MealSuggestions = () => {
    const navigate = useNavigate()
    const [showFilters, setShowFilters] = useState(false)
    const [selectedFilters, setSelectedFilters] = useState([])
    const [appliedFilters, setAppliedFilters] = useState([])

    const handleFilterSelection = (option) => {
        setSelectedFilters((prev) => prev.includes(option) ? prev.filter((item) => item !== option) : [...prev, option])
    }

    const handleClearFilters = () => {
        setSelectedFilters([])
        setAppliedFilters([])
    }

    const handleAppliedFilters = () => {
        setAppliedFilters(selectedFilters)
        setShowFilters(false)
    }

  return (
    <main className='min-h-dvh pb-28'>
        <PageContainer>
            {/*header */}
            <Header
                title='Meal Suggestions'
                showBackButton={true}
            />

            {/*search */}
            <div className='flex items-center gap-3 rounded-xl border border-beige px-4 py-3'>
                <Search size={20} className='shrink-0 text-olive'/>
                <input
                    type='text'
                    placeholder='Search meals'
                    className='w-full bg-transparent text-sm outline-none placeholder:text-brown/50'
                />
            </div>

            {/*quick filters */}
            <div className='mt-5 flex gap-2 overflow-x-auto pb-2'>
                {quickFilters.map((filter) => (
                    <button
                        key={filter}
                        type='button'
                        className={`shrink-0 rounded-full border border-beige px-4 py-2 text-xs font-medium transition-colors ${
                            filter === 'All' ? 'bg-olive text-white' : 'bg-white text-brown hover:bg-beige'
                        }`}
                    >
                        {filter}
                    </button>
                ))}
            </div>

            {/*additional filters */}
            <div>
                <button
                    type='button'
                    onClick={() => setShowFilters(!showFilters)}
                    aria-expanded={showFilters}
                    className='flex items-center gap-2 rounded-xl border border-beige px-4 py-2.5 text-sm font-medium transition-colors hover:bg-beige'
                >
                    <SlidersHorizontal/>
                    Filters
                </button>

                {/*dropdown panel */}
                {showFilters && (
                    <div className='mt-3 rounded-2xl border border-beige p-4 shadow-sm'>
                    {filterGroups.map((group) => (
                        <div key={group.title} className='mb-5 last:mb-0'>
                            <h3 className='mb-3 text-base font-heading'>{group.title}</h3>
                            <div className='flex flex-wrap gap-2'>
                                {group.options.map((option) => (
                                    <button
                                        key={option}
                                        type='button'
                                        onClick={() => handleFilterSelection(option)}
                                        aria-pressed={selectedFilters.includes(option)}
                                        className={`rounded-full border border-beige px-3 py-2 text-xs transition-colors hover:bg-beige ${
                                            selectedFilters.includes(option) ? 'border-olive bg-olive text-white' : 'border-beige bg-whhite hover:bg-beige'}`}
                                    >
                                        {option}
                                    </button>
                                ))}
                            </div>
                        </div>
                    ))}

                    {/*budget filter */}
                    <div className='mt-5'>
                        <h3 className='mb-3 text-base font-heading'>Maximum Budget</h3>
                        <input
                            type='number'
                            placeholder='Enter maximum price'
                            className='w-full rounded-lg border border-beige px-4 py-3 text-sm outline-none placeholder:text-brown/50 focus:border-olive'
                        />
                    </div>

                    {/*filter actions */}
                    <div className='mt-8 flex items-center gap-3'>
                        <button
                            type='button'
                            onClick={handleClearFilters}
                            className='flex-1 rounded-full border border-beige px-4 py-3 text-sm font-medium hover:bg-beige'
                        >
                            Clear All
                        </button>
                        <button
                            type='button'
                            onClick={handleAppliedFilters}
                            className='flex-1 rounded-full border bg-olive px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-brown'
                        >
                            Apply Filters
                        </button>
                    </div>
                </div>
                )}
            </div>

            {/*meal suggestions */}
            <section className='mt-6 flex flex-col gap-4'>
                {meals.map((meal) => (
                    <article
                        key={meal.id}
                        className='flex items-center gap-3 rounded-2xl border border-beige p-3'
                    >
                        <img
                            src={meal.image}
                            alt={meal.name}
                            className='h-24 w-24 shrink-0 rounded-xl object-cover'
                        />

                        <div className='min-w-0 flex-1'>
                            <h2 className='font-heading text-lg'>{meal.name}</h2>
                            <p className='mt-1 text-xs text-brown/70'>Cook time: {meal.cookingTime}</p>

                            <div className='mt-3 flex flex-wrap gap-2'>
                                {meal.tags.map((tag) => (
                                    <span key={tag} className='rounded-full bg-sage/30 px-3 py-1 text-[10px]'>{tag}</span>
                                ))}
                            </div>
                        </div>

                        <button
                            type='button'
                            aria-label={`Save ${meal.name}`}
                            className='flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-olive transition-colors hover:bg-beige'
                        >
                            <Heart size={20}/>
                        </button>
                    </article>
                ))}
            </section>
        </PageContainer>

        <BottomNavigation/>
    </main>
  )
}

export default MealSuggestions