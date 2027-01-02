const meals = [
    {
        id: 1,
        name: 'Beef Pilau',
        cookingTime: '1 hour',
        cookingTimeMinutes: 60,
        price: 350,
        category: 'Lunch',
        image: '/images/pilau.png',
        tags: ['High Protein', 'Filling'],
        description: 'Simple, delicious and wholesome',
        ingredients: [
            '1 cup rice',
            '200g beef',
            '2 onions',
            '2 tomatoes',
            'Pilau Masala'
        ],
        instructions: [
            'Wash and prepare the rice.',
            'Boil the beef until tender.',
            'Fry the spices, then mix with the beef and rice.'
        ]
    },
    {
        id: 2,
        name: 'Biryani and Chicken',
        cookingTime: '1 hour',
        cookingTimeMinutes: 60,
        price: 450,
        category: 'Dinner',
        image: '/images/Biryani&chicken.jpg',
        tags: ['High Protein', 'Filling'],
        description: 'A flavourful rice dish served with tender chicken.',
        ingredients: [
            '1 cup basmati rice',
            '2 chicken pieces',
            '2 onions',
            '2 tomatoes',
            'Biryani spices',
            'Cooking oil'
        ],
        instructions: [
            'Wash and prepare the rice.',
            'Cook the chicken with onions, tomatoes and spices.',
            'Prepare the rice and serve with the cooked chicken.'
        ]
    },
    {
        id: 3,
        name: 'Chapo Beans',
        cookingTime: '10 mins',
        cookingTimeMinutes: 10,
        price: 150,
        category: 'Dinner',
        image: '/images/chapo-beans.png',
        tags: ['High Protein', 'Quick'],
        description: 'A simple and filling meal for any day.',
        ingredients: [
            '2 chapatis',
            '1 cup cooked beans',
            '1 onion',
            '2 tomatoes',
            'Cooking oil',
            'Salt'
        ],
        instructions: [
            'Chop the onions and tomatoes.',
            'Fry the onions and tomatoes, then add the beans.',
            'Allow the beans to cook and serve with chapatis.'
        ]
    },
    {
        id: 4,
        name: 'Cake',
        cookingTime: '0 min',
        cookingTimeMinutes: 0,
        price: 200,
        category: 'Dessert',
        image: '/images/cake.jpg',
        tags: ['Sugar', 'Dessert'],
        description: 'A sweet treat for your dessert cravings.',
        ingredients: [
            '2 cups flour',
            '1 cup sugar',
            '2 eggs',
            '1/2 cup milk',
            '1/2 cup butter',
            'Baking powder'
        ],
        instructions: [
            'Mix the flour, sugar and baking powder.',
            'Add the eggs, milk and butter, then mix well.',
            'Pour into a baking tin and bake until ready.'
        ]
    }
]

export default meals