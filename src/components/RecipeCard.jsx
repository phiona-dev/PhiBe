import { Clock } from 'lucide-react'

const RecipeCard = ({
    image,
    title,
    description,
    cookingTime,
    onClick,
}) => {
  return (
    <div
        onClick={onClick}
        className='overflow-hidden rounded-2xl border border-beige bg-white'
    >
        <img
            src={image}
            alt={title}
            className='h-40 w-full object-cover'
        />
        <div className='flex flex-col gap-2 p-4'>
            <h3 className='text-lg font-heading text-brown'>
                {title}
            </h3>
            <p className='text-sm text-brown/70'>
                {description}
            </p>

            <div className='flex items-center gap-2 text-sm text-olive'>
                <Clock size={16} />
                <span>{cookingTime}</span>
            </div>
        </div>
    </div>
  )
}

export default RecipeCard