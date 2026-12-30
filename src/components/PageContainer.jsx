const PageContainer = ({ children, className = '' }) => {
  return (
    <div
      className={`mx-auto w-full max-w-[390px] px-5 sm:max-w-2xl sm:px-6 lg:max-w-6xl lg:px-10 ${className}`}
    >
      {children}
    </div>
  )
}

export default PageContainer