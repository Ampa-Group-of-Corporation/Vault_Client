import React from 'react'
import '../components/dashboard/dashboard.css'
const SearchComponent = ({setIsActive,isActive}) => {
  return (
    <div >

<span
          className="search"
          onClick={() => setIsActive(!isActive)}
        >
          <label>
            <span className="iconoir-search"></span>
          </label>
          <input className="bar" type="text" placeholder="Search..." />
        </span>
    </div>
  )
}

export default SearchComponent