const Input = ({
    label,
    type='text',
    placeholder,
    value,
    onChange,
    name,
    required=false,
    disabled=false,
    className=''
}) => {
  return (
    <div className='flex flex-col gap-2'>
        {label && (
            <label
                htmlFor={name}
                className='text-sm font-medium text-brown'
            >
                {label}
            </label>
        )}
        <input
            id={name}
            name={name}
            type={type}
            placeholder={placeholder}
            value={value}
            onChange={(event) => onChange?.(event.target.value)}
            required={required}
            disabled={disabled}
            min='1' //sets the minimum allowed amount
            step='1' //allows whole number increments
            className={`w-full rounded-lg border border-beige bg-white px-4 py-3 text-sm text-brown outline-none placeholder:text-brown/50 focus:border-olive disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
        />
    </div>
  )
}

export default Input