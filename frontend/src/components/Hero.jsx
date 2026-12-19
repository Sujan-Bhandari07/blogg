import React from 'react'
import star from "../assets/star_icon.svg"
import gradient from "../assets/gradientBackground.png"
import "../styles/Home.css"
import { useDispatch, useSelector } from 'react-redux'
import { setSearchTerm } from '../services/Blogslice'


const Hero = () => {
  const dispatch = useDispatch()
  const { searchTerm } = useSelector(state => state.blog)

  const handleSearch = (event) => {
    event.preventDefault()
  }

  return (
<section className="hero">
  <img className="hero-glow" src={gradient} alt="" aria-hidden="true" />
  <div className="hero-kicker"><img src={star} alt="" /> A home for thoughtful writing</div>
  <h1 className="hero-title">Ideas worth<br /><span>spending time with.</span></h1>
  <p className="hero-description">Discover perspectives, stories, and useful ideas from a community of curious writers. Find your next read, or share something of your own.</p>
  <form className="hero-search" onSubmit={handleSearch} role="search">
    <label className="sr-only" htmlFor="blog-search">Search stories</label>
    <input
      id="blog-search"
      onChange={(event) => dispatch(setSearchTerm(event.target.value))}
      value={searchTerm} 
      type="search"
      placeholder="Search stories, topics, and ideas"
    />
    <button type="submit">Explore stories <span aria-hidden="true">→</span></button>
  </form>
</section>
  )
}

export default Hero