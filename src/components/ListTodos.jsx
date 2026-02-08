import React from 'react'

function ListTodos({ data }) {
  return (
    <div>
      
      <ul>
        {
          data.map((item, index) => (
            <li key={index}>{item.todo}</li>
          ))
        }
      </ul>
    </div>
  )
}

export default ListTodos