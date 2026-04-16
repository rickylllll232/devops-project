import { useEffect, useState } from 'react'

function App() {
  const [foods, setFoods] = useState([])
  const [name, setName] = useState('')
  const [category, setCategory] = useState('protein')

const API_URL = 'http://54.90.221.31:3000/api/foods'

  // Obtener alimentos
  const fetchFoods = async () => {
    const res = await fetch(API_URL)
    const data = await res.json()
    setFoods(data)
  }

  useEffect(() => {
    fetchFoods()
  }, [])

  // Agregar alimento
  const addFood = async () => {
    if (!name) return

    await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ name, category })
    })

    setName('')
    fetchFoods()
  }

  return (
    <div style={{ padding: '20px' }}>
      <h1>FoodLog Analyzer 🍎</h1>

      <input
        type="text"
        placeholder="Food name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <select onChange={(e) => setCategory(e.target.value)}>
        <option value="protein">Protein</option>
        <option value="carbs">Carbs</option>
        <option value="fat">Fat</option>
        <option value="drink">Drink</option>
      </select>

      <button onClick={addFood}>Add</button>

      <h2>History</h2>
      <ul>
        {foods.map((food) => (
          <li key={food._id}>
            {food.name} - {food.category}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App