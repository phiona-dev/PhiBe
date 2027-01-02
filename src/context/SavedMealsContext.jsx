import { createContext, useState, useEffect } from "react"

const SavedMealsContext = createContext()


export const SavedMealsProvider = ({ children }) => {
    const [savedMeals, setSavedMeals] = useState(() => {
        const storedMeals = localStorage.getItem('savedMeals')
        return storedMeals ? JSON.parse(storedMeals) : []
    })

    useEffect(() => {
        localStorage.setItem('savedMeals', JSON.stringify(savedMeals))
    }, [savedMeals])
    
    const toggleSavedMeal = (mealId) => {
        setSavedMeals((previousSavedMeals) => previousSavedMeals.includes(mealId) ? previousSavedMeals.filter((id) => id !== mealId) : [...previousSavedMeals, mealId])
    }

    return (
        <SavedMealsContext.Provider value={{ savedMeals, toggleSavedMeal }}>
            {children}
        </SavedMealsContext.Provider>
    )

}

export default SavedMealsContext