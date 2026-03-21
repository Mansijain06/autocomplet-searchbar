import React from 'react'

const Input = ({query, setQuery}) => {

    function handleChange(e) {
        setQuery(e.target.value);
    }
  return (
    <input className='search' placeholder='search' value={query} onChange={(e) => handleChange(e)}/>
  )
}

export default Input
