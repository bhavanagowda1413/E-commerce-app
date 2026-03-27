import { useState, useEffect } from 'react'
import axios from 'axios'

function App() {
  const [data, setData] = useState(null)
  const [item, setItem] = useState('laptop')

  useEffect(() => {
    axios.get(`http://localhost:5000/api/analyze/${item}`)
      .then(res => setData(res.data))
      .catch(err => console.log(err))
  }, [item])

  if (!data) return <h1>Loading Market Intelligence...</h1>

  const style = {
    border: data.isUrgent ? '3px solid red' : '1px solid gray',
    backgroundColor: data.isUrgent ? '#ffe6e6' : '#fff',
    padding: '30px',
    borderRadius: '20px',
    textAlign: 'center'
  }

  return (
    <div style={{ padding: '50px', textAlign: 'center' }}>
      
      <button onClick={() => setItem('laptop')}>Laptop</button>
      <button onClick={() => setItem('shirt')} style={{marginLeft: '10px'}}>Shirt</button>

      <div style={style}>
        {data.isUrgent && <h2 style={{color:'red'}}>⚠️ URGENT</h2>}
        
        <h1>{data.name}</h1>
        <h2>${data.price}</h2>

        <p><b>News:</b> {data.newsHeadline}</p>
        <p><b>Score:</b> {data.sentimentScore}</p>

        <h3 style={{color: data.isUrgent ? 'red' : 'green'}}>
          {data.recommendation}
        </h3>

        <button>
          {data.isUrgent ? "BUY NOW" : "ADD TO CART"}
        </button>
      </div>
    </div>
  )
}

export default App