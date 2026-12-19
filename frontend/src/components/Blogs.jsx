import React from 'react'
import {blogCategories} from "../assets/assets.js"
import "../styles/Blogs.css"
import Card from './Card.jsx'
import { useDispatch, useSelector } from 'react-redux'
import { setcategory } from '../services/Blogslice.jsx'

const Blogs = () => {
  const dispatch = useDispatch()
  const { category } = useSelector(state => state.blog)
  
  return (
    <section className="blogs" aria-label="Browse blog stories">
      <div className="blogs-heading">
        <div>
          <p className="section-eyebrow">THE JOURNAL</p>
          <h2>Stories for curious minds</h2>
        </div>
        <p>Fresh ideas from writers who have something to say.</p>
      </div>
      <div className="category" aria-label="Filter by category">
        {blogCategories?.map((item, id) => (
          <button 
            className={category.toLowerCase() === item.toLowerCase() ? "active" : ""}
            aria-pressed={category.toLowerCase() === item.toLowerCase()}
            onClick={() => dispatch(setcategory({ cat: item.toLowerCase() }))} 
            key={id}
          >
            {item}
          </button>
        ))}
      </div>
  <div className="cards">

<Card />

    </div>
      </section>

  )
}

export default Blogs