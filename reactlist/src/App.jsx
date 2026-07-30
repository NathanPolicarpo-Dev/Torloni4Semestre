//imports
import { useEffect, useState } from 'react'
import axios from "axios"
import './App.css'

function App() {
  //states e variaveis
  //funcoes e effects



  const [tasklist, setTasklist] = useState([]);

  const getTaks = () => {
    try {
      const APIReturn = axios.get("http://localhost:3000/taskpoint")
      const dataAPI = APIReturn.data
      setTasklist(dataAPI)
    } catch (error) {
      alert("Erro ao carregar os dados")
      console.log(error);
    }
  }

  const createTaks = () => {}

  const putTaks = () => {}

  const deleteTaks = () => {}

  useEffect(()=>{
    getTaks()
  }, [])

  return (
    <>
      <header className='header-section'>
        <h1 className='header-section__title'>React List</h1>
      </header>

      <main className='body-section'>
        <form className='cad-task'>
          <input
            type="text"
            className='cad-task__entry'
            placeholder='Adicione uma tarefa'
          />
          <button className='cad-task__btn-confirm'>Adicione</button>
        </form>

        <section className='cardlist'>

          {
            tasklist.map(task => {
              return (
                <article className='cardtask' key={task.id}>
                  <p className='cardtask__task-text'>Estudar propriedades em React</p>
                  <div className='cardtask__icon-box'>
                    <div className='cardlist__icon'></div>
                    <div className='cardlist__icon'></div>

                  </div>
                </article>
              )
            })
          }


        </section>
      </main>

      <footer className='footer-section'>
        <p className='footer-section__right-text'>2026 React List - Todos os direitos</p>
      </footer>
    </>

  )
}

export default App