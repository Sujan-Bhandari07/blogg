import { useEffect } from 'react'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'
import { useGetallpostQuery } from '../services/Blogapi.jsx'
import "../styles/Blogs.css"
import Loader from './Loader.jsx'
import { useSelector } from 'react-redux'

const Card = () => {
  const navigate = useNavigate()
  const { category, searchTerm } = useSelector(state => state.blog)
  const { data: d, isFetching, isError, isSuccess, error } = useGetallpostQuery()

  useEffect(() => {
    if (isError) {
      toast.error(error?.data?.message || 'Failed to load blogs')
    }
  }, [isError, error])

  // Filter blogs based on both category and search term
  const filteredBlogs = d?.data?.filter((item) => {
    const matchesCategory = category === "all" || item.category.toLowerCase() === category.toLowerCase()
    const matchesSearch = !searchTerm || 
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.subtitle && item.subtitle.toLowerCase().includes(searchTerm.toLowerCase()))
    
    return matchesCategory && matchesSearch
  })
  

  if (isFetching && !d) return <div className="cards-message" role="status">Finding your next read…</div>
  if (isError) return <div className="cards-message cards-error" role="alert">{error?.data?.message || 'Stories could not be loaded. Please try again.'}</div>

  return isSuccess ? (
    <>
      {filteredBlogs?.length > 0 ? (
        filteredBlogs.map((item) => (
          <button key={item._id} type="button" onClick={() => navigate(`/blog/${item._id}`)} className="card">
            <img src={item.image} alt="" loading="lazy" />
            <div className="tala">
              <div className="cat">{item.category}</div>
              <h3 className="card-title">{item.title}</h3>
              <div className="desc">{item.subtitle}</div>
              <span className="card-read">Read story <span aria-hidden="true">→</span></span>
            </div>
          </button>
        ))
      ) : (
        <div className="cards-message">
          <h3>No stories found</h3>
          <p>Try a different search or choose another topic.</p>
        </div>
      )}
    </>
  ) : <Loader />
}

export default Card