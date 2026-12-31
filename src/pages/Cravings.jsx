import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import PageContainer from '../components/PageContainer'
import Button from '../components/Button'
import BottomNavigation from '../components/BottomNavigation'

const Cravings = () => {
    const [selectedCravings, setSelectedCravings] = useState([])

    const handleCravingSelection = (cravingName) => {
        setSelectedCravings((prev) => prev.includes(cravingName) ? prev.filter((item) => item !== cravingName) : [...prev, cravingName])
    }
    const cravings = [
        { id: 1, name: 'Filling', image: '/images/pilau.png' },
        { id: 2, name: 'Sweet', image: '/images/cake.jpg' },
        { id: 3, name: 'Spicy', image: '/images/spicy.jpg' },
        { id: 4, name: 'Light', image: '/images/light-food.jpg' },
        { id: 5, name: 'Traditional', image: '/images/traditional-food.jpg' },
        { id: 1, name: 'Healthy', image: '/images/healthy-food.jpg' },

    ]

    const navigate = useNavigate()

  return (
    <main className='min-h-dvh pb-28'>
        <PageContainer>
            {/*header */}
            <Header
                title='What are you craving?'
                showBackButton={true}
            />

            {/* instructions */}
            <section>
                <p className='font-body text-sm text-olive lg:text-base'>Pick one or more</p>
            </section>

            {/*cravings options */}
            <section className='mt-12 grid grid-cols-3 gap-3 lg:gap-5'>
                {cravings.map((craving) => (
                    <button
                        key={craving.id}
                        type='button'
                        onClick={() => handleCravingSelection(craving.name)}
                        aria-pressed={selectedCravings.includes(craving.name)}
                        className={`flex flex-col items-center overflow-hidden rounded-2xl border border-stone-300 transition-colors hover:border-olive focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive lg:rounded-3xl ${
                            selectedCravings.includes(craving.name) ? 'border-2 border-olive bg-beige/30' : 'border-stone-300 hover:border-olive'
                        }`}
                    >
                        <img
                            src={craving.image}
                            alt={craving.name}
                            className='aspect-square w-full object-cover'
                        />
                        <span className='flex min-h-10 w-full items-center justify-center px-1 py-2 font-body text-xs font-medium lg:min-h-12 lg:text-sm'>
                            {craving.name}
                        </span>
                    </button>
                ))}
            </section>

            {/*find meals */}
            <section className='mt-10 flex justify-center'>
                <Button
                    onClick={() => navigate('/suggestions', { state: { cravings: selectedCravings } })}
                    disabled={selectedCravings.length === 0}
                    className='min-w-52'
                >
                    Find Meals
                </Button>
            </section>
        </PageContainer>

        <BottomNavigation/>
    </main>
  )
}

export default Cravings