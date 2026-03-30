// Write your code here
import './index.css'

const TodoItem = props => {
  const {todoList, onDeleteTodo} = props
  const {title, id} = todoList

  const onDelete = () => {
    onDeleteTodo(id)
  }

  return (
    <li className="list-type">
      <div className="list-content">
        <p className="content">{title}</p>
        <button type="button" className="delete-button" onClick={onDelete}>
          Delete
        </button>
      </div>
    </li>
  )
}

export default TodoItem
