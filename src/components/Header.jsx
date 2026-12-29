import { ArrowLeft } from "lucide-react"
import { useNavigate } from "react-router-dom"


const Header = ({
    title,
    showBackButton=false,
    rightAction
}) => {
    const navigate = useNavigate()

  return (
    <header className='flex items-center justify-between px-5 py-4'>
        <div className="flex items-center gap-3">
            {showBackButton && (
                <button
                    type='button'
                    onClick={() => navigate(-1)}
                    className='flex h-10 w-10 items-center justify-center rounded-full border border-beige text-brown'
                >
                    <ArrowLeft size={20}/>
                </button>
            )}
            <h1 className='text-xl font-heading text-brown'>
                {title}
            </h1>
        </div>

        {rightAction && (
            <div>
                {rightAction}
            </div>
        )}
    </header>
  )
}

export default Header