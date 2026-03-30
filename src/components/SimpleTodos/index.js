import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'
import TodoItem from '../TodoItem'

import './index.css'

const initialTodosList = [
  {
    id: 1,
    title: 'Book the ticket for today evening',
  },
  {
    id: 2,
    title: 'Rent the movie for tomorrow movie night',
  },
  {
    id: 3,
    title: 'Confirm the slot for the yoga session tomorrow morning',
  },
  {
    id: 4,
    title: 'Drop the parcel at Bloomingdale',
  },
  {
    id: 5,
    title: 'Order fruits on Big Basket',
  },
  {
    id: 6,
    title: 'Fix the production issue',
  },
  {
    id: 7,
    title: 'Confirm my slot for Saturday Night',
  },
  {
    id: 8,
    title: 'Get essentials for Sunday car wash',
  },
]

// Write your code here
class SimpleTodos extends Component {
  state = {todoLists: initialTodosList, inputData: '', error: ''}

  onAddTodo = () => {
    const {todoLists, inputData} = this.state

    if (inputData === '') {
      this.setState({error: 'Todo cannot be empty!'})
      return
    }

    const newData = {id: uuidv4(), title: inputData}

    this.setState(prevState => ({
      todoLists: [...prevState.todoLists, newData],
      inputData: '',
      error: '',
    }))
  }

  onChangeInput = event => {
    this.setState({inputData: event.target.value})
  }

  onDeleteTodo = id => {
    const {todoLists} = this.state

    const filteredTodoList = todoLists.filter(eachTodo => eachTodo.id !== id)

    this.setState({todoLists: filteredTodoList})
  }

  onSavingExistingTask = (id, taskTitle) => {
    const {todoLists} = this.state

    const newUpdatedTodoList = todoLists.map(eachTodo => {
      if (eachTodo.id === id) {
        return {...eachTodo, title: taskTitle}
      }
      return eachTodo
    })

    this.setState({todoLists: newUpdatedTodoList})
  }

  render() {
    const {todoLists, inputData, error} = this.state

    return (
      <div className="bg-container">
        <div className="card-container">
          <h1 className="heading">Simple Todos</h1>

          <div className="add-input-container">
            <input
              type="text"
              placeholder="text"
              className="input-field"
              value={inputData}
              onChange={this.onChangeInput}
            />

            <button
              type="button"
              className="add-button"
              onClick={this.onAddTodo}
            >
              Add
            </button>
          </div>
          <div className="error-container">
            {error && <p className="error-msg">{error}</p>}
          </div>
          <ul>
            {todoLists.map(eachTodo => (
              <TodoItem
                todoList={eachTodo}
                key={eachTodo.id}
                onDeleteTodo={this.onDeleteTodo}
                isEditedTask={this.onSavingExistingTask}
              />
            ))}
          </ul>
        </div>
      </div>
    )
  }
}

export default SimpleTodos
