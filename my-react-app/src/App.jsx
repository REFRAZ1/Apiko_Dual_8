import { useState } from 'react'



function App() {
  const [name, setName] = useState("");

  function handleChange(e){
    return setName(e.target.value)
  }

  function message(){
    return alert(`${name} по вас вже виїхали хе-хе`)
  }

  return(
    <>
    <p>ВІТАЄМО!!! Ви виграли 1 000 000 БАКСІВ</p>

    <form>
      <input 
        type="text"
        value={name}
        onChange={handleChange}
        placeholder="Введіть ваше ім'я"
        />
    </form>

    <p>Ваше ім'я: {name}</p>

    <button onClick={message}>Так</button>
    <button onClick={message}>Ні</button>

    </>
  )
}

export default App