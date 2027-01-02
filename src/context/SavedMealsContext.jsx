import { createContext, useState } from "react"

const SavedMealsContext = createContext()


export const SavedMealsProvider = ({ children }) => {
    const [savedMeals, setSavedMeals] = useState([])
    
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