import React from 'react'

const List = ({item}) => {
    console.log("uten", item)
  return (
    <li className='list-item'>
        {item}
    </li>
  )
}

export default List
