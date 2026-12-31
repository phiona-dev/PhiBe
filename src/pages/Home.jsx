import { ArrowRight } from "lucide-react"
import { useNavigate } from "react-router-dom"
import BottomNavigation from "../components/BottomNavigation"
import PageContainer from "../components/PageContainer"

const Home = () => {

    const navigate = useNavigate()

    const hour = new Date().getHours()

    const greeting = hour < 12 ? 'Good Morning' : hour < 18 ? 'Good Afternoon' : 'Good Evening'

  return (
    <main className='min-h-dvh bg-white pb-28'>
        <PageContainer >
            
            {/*greeting section */}
            <section className='flex items-center justify-between pt-[50px] lg:pt-16'>
                <div>
                    <h1 className='font-heading text-3xl text-brown lg:text-4xl'>{greeting}</h1>
                    <p className='mt-1 font-body text-base text-brown lg:text-lg'>Phiona!</p>
                </div>

                <button
                    type='button'
                    onClick={() => navigate('/profile')}
                    aria-label='Open profile'
                    className='rounded-3xl transition-transform hover:scale-105 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive'
                >
                    <img
                    src='/images/profile-icon.jpg'  
                    alt='profile'
                    className='h-11 w-11 rounded-3xl object-cover lg:h-14 lg:w-14'
                    />
                </button>
            </section>

            {/*introduction */}
            <section className='mt-7 lg:mt-9'>
                <p className='font-body text-sm text-olive lg:text-base'>What are we eating today?</p>
            </section>

            {/*budget section*/}
            <section className='mt-5'>
                <div className='relative h-40 overflow-hidden rounded-2xl bg-olive p-[18px] lg:h-48 lg:rounded-3xl lg:p-7'>
                    <h2 className='max-w-[230px] font-heading text-xl text-white lg:max-w-sm lg:text-2xl'>Find Meals within your budget</h2>
                    <p className='mt-2 max-w-[220px] font-body text-sm text-white lg:max-w-sm lg:text-base'>Enter your budget and get started</p>
                    <img
                        src='/images/wallet.png'
                        alt='Wallet image'
                        className='absolute bottom-3 right-3 h-16 w-24 object-contain lg:bottom-5 lg:right-6 lg:h-24 lg:w-36'
                    />

                    <button
                        type='button' 
                        onClick={() => navigate('/budget')}
                        className='absolute bottom-[10px] left-[18px] inline-flex items-center gap-3 rounded-full bg-beige px-4 py-2 font-body text-sm font-medium text-brown transition-colors hover:bg-white lg:px-6 lg:py-3.5 lg:text-base'
                    >
                        <span>Set Budget</span>
                        <ArrowRight size={16}/>
                    </button>
                </div>
            </section>
            
            {/*Quick options */}
            <section className='mt-6'>
                <h2 className='font-heading text-lg text-brown lg:text-xl'>Quick Options</h2>

                <div className='mt-3 grid grid-cols-3 gap-2.5 lg:mt-5 lg:gap-5'>
                    <button
                        type='button'
                        onClick={() => navigate('/cravings')}
                        className='overflow-hidden rounded-2xl cursor-pointer border border-beige bg-white text-left lg:rounded-3xl transition-colors hover:border-olive focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive'
                    >
                        <img
                            src='/images/fork&spoon.png'
                            alt=''
                            className='aspect-[110/98] w-full object-cover lg:aspect-[4/3]'
                        />
                        <span className='block min-h-12 px-3 py-2 font-body text-xs text-brown lg:min-h-16 lg:px-4 lg:py-3 lg:text-sm'>
                            I'm craving something
                        </span>
                    </button>

                    <button
                        type='button'
                        onClick={() => navigate('/suggestions')}
                        className='overflow-hidden cursor-pointer rounded-2xl border border-beige bg-white text-left  lg:rounded-3xl transition-colors hover:border-olive focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive'
                    >
                        <img
                            src='/images/basket.png'
                            alt=''
                            className='aspect-[110/98] w-full object-cover lg:aspect-[4/3]'
                        />
                        <span className='block min-h-12 px-3 py-2 font-body text-xs text-brown lg:min-h-16 lg:px-4 lg:py-3 lg:text-sm'>See suggestions</span>
                    </button>

                    <button
                        type='button'
                        onClick={() => navigate('/goals')}
                        className='overflow-hidden cursor-pointer rounded-2xl border border-beige bg-white text-left  lg:rounded-3xl transition-colors hover:border-olive focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive'
                    >
                        <img
                            src='/images/target.png'
                            alt=''
                            className='aspect-[110/98] w-full object-cover lg:aspect-[4/3]'
                        />
                        <span className='block min-h-12 px-3 py-2 font-body text-xs text-brown lg:min-h-16 lg:px-4 lg:py-3 lg:text-sm'>My body goals</span>
                    </button>
                </div>
            </section>

            {/*popular meals */}
            <section className='mt-6'>
                <div className='mb-3 flex items-center justify-between'>
                    <h2 className='font-heading text-lg text-brown lg:text-xl'>Popular Meals</h2>
                    <button
                        type='button'
                        onClick={() => navigate('/suggestions')}
                        className='font-body text-xs font-medium text-olive hover:text-brown lg:text-sm'
                    >
                        See All
                    </button>
                </div>
                <button
                    type='button'
                    onClick={() => navigate('/recipe/biryani-chicken')}
                    className='flex h-28 w-full overflow-hidden rounded-2xl bg-beige text-left transition-shadow hover:shadow-md cursor-pointer lg:h-36 lg:rounded-3xl'
                >
                    <img
                        src='/images/Biryani&chicken.jpg'
                        alt='Biryani and chicken'
                        className='h-full w-28 shrink-0 object-cover lg:w-36'
                    />
                    <div className='flex min-w-0 flex-col justify-center gap-2 px-4 lg:gap-3 lg:px-6'>
                        <h3 className='font-heading text-lg text-brown lg:text-xl'>Biryani and Chicken</h3>
                        <p className='font-body text-xs text-olive lg:text-sm'>Budget: ksh 250</p>
                        <p className='font-body text-xs text-olive lg:text-sm'>Cooking time: 1 hour</p>
                    </div>
                </button>
            </section>        

        </PageContainer>
        <BottomNavigation/>
    </main>
  )
}

export default Home