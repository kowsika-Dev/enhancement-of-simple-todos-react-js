// Write your code here
import {useState} from 'react'

import './index.css'

const TodoItem = props => {
  const {todoList, onDeleteTodo, isEditedTask} = props
  const {title, id} = todoList

  const [isEdit, setIsEdit] = useState(false)
  const [isChecked, setCheck] = useState(false)
  const [taskTitle, setTaskTitle] = useState(title)

  const onClickEdit = () => {
    setIsEdit(true)
  }

  const onDelete = () => {
    onDeleteTodo(id)
  }

  const onChangeTitle = event => {
    setTaskTitle(event.target.value)
  }

  const onSaveEditTask = () => {
    setIsEdit(false)
    isEditedTask(id, taskTitle)
  }

  const onClickCheckInput = event => {
    setCheck(event.target.checked)
  }

  const isCheckedTrue = isChecked ? 'checked-input' : ''

  return (
    <li className="list-type">
      {isEdit ? (
        <div className="save-button-container">
          <input
            type="text"
            className="edited-content"
            onChange={onChangeTitle}
            value={taskTitle}
          />
          <button
            type="button"
            onClick={onSaveEditTask}
            className="save-button"
          >
            Save
          </button>
        </div>
      ) : (
        <div className="list-content">
          <div className="checkbox-content-container">
            <input
              type="checkbox"
              id={id}
              checked={isChecked}
              onChange={onClickCheckInput}
            />
            <p className={`content ${isCheckedTrue}`} htmlFor={id}>
              {title}
            </p>
          </div>
          <div>
            <button type="button" className="edit-button" onClick={onClickEdit}>
              Edit
            </button>
          </div>
        </div>
      )}
      <div>
        <button type="button" className="delete-button" onClick={onDelete}>
          Delete
        </button>
      </div>
    </li>
  )
}

export default TodoItem
