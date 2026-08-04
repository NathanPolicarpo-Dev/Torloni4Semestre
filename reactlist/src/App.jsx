//imports
import { useEffect, useState } from 'react'
import axios from "axios"
import './App.css'

function App() {

  const [tasklist, setTasklist] = useState([]);

  const [taskValue, setTaskValue,] = useState("")
  const [editMode, setEditMode,] = useState("false")
  const [idToEdit, setIdToEdit,] = useState(0)

  const getTaks = async () => {
    try {
      const APIReturn = await axios.get("http://localhost:3000/taskpoint")
      const dataAPI = APIReturn.data
      setTasklist(dataAPI)
    } catch (error) {
      alert("Erro ao carregar os dados")
      console.log(error);
    }
  }

  const createTask = async (e) => {
    e.preventDefault()// parar/capturar o evento do formulario`

    if (taskValue.trim().lenght == 0) {
      alert("preencha o texto da tarefa");
    }

    try {
      const APIREturn = await axios.post("http://localhost:3000/taskpoint", {
        descricao: taskValue,
      })
      alert("Tarefa cadastrada!");
      getTaks();
    } catch (error) {
      alert("Erro ao cadastrar!")
      console.log("Error")
    }


  }

  const putTask = (item) => {
    setEditMode(item.descricao)
    setEditMode(true)
    setIdToEdit(taskItem.id)
   }

  const confirmputTask = () => { }

  const deleteTask = async (taskItem) => {

    const querApagar = confirm(`Quer realmente'' `)

    if (!querApagar) return false

    try {
      await axios.post(`http://localhost:3000/ ${taskItem.id}`)
      alert("Registro apagado com sucesso!")
    } catch (error) {

    }
  }

  useEffect(() => {
    getTaks()
  }, [])

  return (
    <>
      <header className='header-section'>
        <h1 className='header-section__title'>React List</h1>
      </header>

      <main className='body-section'>
        <form className='cad-task' onSubmit={createTask}>
          <input
            type="text"
            className='cad-task__entry'
            placeholder='Adicione uma tarefa'
            value={taskValue}
            onChange={(e) => {
              setTaskValue(e.target.value)
            }}
          />
          <button className='cad-task__btn-confirm'>Adicione</button>
        </form>

        <section className='cardlist'>

          {
            tasklist.map((task) => (

              <article className='cardtask' key={task.id}>
                <p className='cardtask__task-text'>Estudar propriedades em React</p>
                <div className='cardtask__icon-box'>
                  <div className='cardlist__icon'></div>
                  <div className='cardlist__icon'></div>

                </div>
              </article>

            ))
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