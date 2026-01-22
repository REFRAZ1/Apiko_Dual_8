import { useState } from 'react'
import './index.css'

function App() {
  const [name, setName] = useState("");

  function handleChange(e) {
    return setName(e.target.value)
  }

  function message() {
    return alert(`${name} по вас вже виїхали хе-хе`)
  }

  return (
    <>
      <div className='flex flex-col items-center justify-center gap-4' >
        <p className='justify-center'>ВІТАЄМО!!! Ви виграли 1 000 000 БАКСІВ</p>

        <form>
          <input
            type="text"
            value={name}
            onChange={handleChange}
            placeholder="Введіть ваше ім'я"
            className='border' />
        </form>

        <p>Ваше ім'я: {name}</p>

        <button onClick={message} className='border w-96 hover:bg-sky-600'>Так</button>
        <button onClick={message} className='border w-96 hover:bg-sky-600'>Ні</button>
      </div>
    </>
  )
}

export default App