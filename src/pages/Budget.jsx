import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import PageContainer from '../components/PageContainer'
import Input from '../components/Input'
import Button from '../components/Button'
import BottomNavigation from '../components/BottomNavigation'

const Budget = () => {
    const [budget, setBudget] = useState('300')
    const navigate = useNavigate()


  return (
    <main className='min-h-dvh pb-28'>
        <PageContainer>
            <Header
                title='Your Budget'
                showBackButton={true}
            />

            {/*Budget illustration*/}
            <section className='mt-10 flex justify-center'>
                <img
                    src='/images/BudgetScreen-wallet.jpg'
                    alt='Wallet illustration'
                    className='h-24 w-28 rounded-2xl object-contain'
                />
            </section>

            {/*instructions */}
            <section className='mt-8 text-center'>
                <h2 className='font-heading text-2xl text-brown'>How much do you have?</h2>
                <p className='mt-2 font-body text-sm text-olive'>Enter your available budget</p>
            </section>

            {/*budget input */}
            <section className='mt-12'>
                <Input
                    label='Budget amount'
                    name='budget'
                    type='number'
                    value={budget}
                    onChange={(value) => setBudget(Number(value))}
                    placeholder='Enter your budget'
                    className='rounded-xl border-stone-300 py-3'
                />
            </section>

            {/*suggested amounts */}
            <section className='mt-5 flex justify-between gap-2'>
                {[200, 500, 1000].map((amount) => (
                    <button
                        key={amount}
                        type='button'
                        onClick={() => setBudget(String(amount))}
                        className='flex-1 rounded-3xl border border-stone-300 bg-white px-2 py-3 font-body text-sm font-medium text-stone-600 transition-colors hover:border-olive hover:bg-beige'
                    >
                        ksh {amount.toLocaleString()}
                    </button>
                ))}
                
            </section>

            {/*find meals*/}
            <section className='mt-8 flex justify-center'>
                <Button
                    onClick={() => navigate('/suggestions', { state: { budget: budget } })}
                    disabled={!budget || Number(budget) <= 0}
                    className='min-w-52 cursor-pointer'
                >
                    Find Meals
                </Button>
            </section>

        </PageContainer>
        <BottomNavigation/>
    </main>
  )
}

export default Budget