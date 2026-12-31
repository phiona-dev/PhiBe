import { NavLink } from "react-router-dom"
import { House, Search, CalendarDays, UserRound, PlusCircle } from 'lucide-react'


const BottomNavigation = () => {
    const navigationItems = [
        {
            name: 'Home',
            path: '/home',
            icon: House
        },
         {
            name: 'Discover',
            path: '/discover',
            icon: Search,
        },
        {
            name: 'Add',
            path: '/add',
            icon: PlusCircle,
        },
         {
            name: 'Meal Plan',
            path: '/meal-plan',
            icon: CalendarDays,
        },
        
         {
            name: 'Profile',
            path: '/profile',
            icon: UserRound,
        },
    ]
  return (
    <nav className='fixed bottom-0 left-0 z-50 w-full bg-white px-5 pb-4 pt-2'>
        <div className='mx-auto flex max-w-[390px] items-center justify-between rounded-full bg-brown px-5 py-3 lg:max-w-6xl lg:px-10'>
            {navigationItems.map((item) => {
                const Icon = item.icon

                if (item.name === 'Add') {
                    return (
                        <button
                            key={item.name}
                            type='button'
                            className='flex h-11 w-11 items-center justify-center rounded-full bg-beige text-brown transition-colors hover:bg-white'
                        >
                            <Icon size={24}/>
                        </button>
                    )
                }

                return (
                    <NavLink
                        key={item.name}
                        to={item.path}
                        className={({ isActive }) => 
                        `flex flex-col items-center gap-1 text-xs transition-colors ${
                          isActive ? 'text-white' : 'text-white/60 hover:text-white'
                        }`}
                    >
                        <Icon size={22} />
                        <span className='text-[10px] font-medium lg:text-xs'>{item.name}</span>
                    </NavLink>
                )
            })}
        </div>
    </nav>
  )
}

export default BottomNavigation