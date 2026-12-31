const Button = ({
    children,
    variant='primary',
    type='button',
    onClick,
    disabled=false,
    className='',
}) => {
    const baseStyles = 'inline-flex items-center justify-center rounded-full px-6 py-3 font-body text-sm font-medium transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50'
    const variants = {
        primary: 'bg-olive text-white hover:bg-brown',
        secondary: 'border border-beige bg-white text-brown hover:bg-beige',
    }

    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={`${baseStyles} ${variants[variant]} ${className}`}
        >
            {children}
        </button>
    )
}

export default Button