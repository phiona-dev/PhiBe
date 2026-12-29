import { NavLink } from "react-router-dom"
import { House, Search, CalendarDays, UserRound } from 'lucide-react'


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
    <nav className='fixed bottom-0 left-0 z-50 w-full border-t border-beige bg-white'>
        <div className='mx-auto flex max-w-md items-center justify-around px-4 py-3'>
            {navigationItems.map((item) => {
                const Icon = item.icon
                return (
                    <NavLink
                        key={item.name}
                        to={item.path}
                        className={({ isActive }) => 
                        `flex flex-col items-center gap-1 text-xs transition-colors ${
                          isActive ? 'text-olive' : 'text-brown/50'
                        }`}
                    >
                        <Icon size={22} />
                        <span>{item.name}</span>
                    </NavLink>
                )
            })}
        </div>
    </nav>
  )
}

export default BottomNavigation