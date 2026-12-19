import { toast } from "react-hot-toast"
import { Link, useLocation } from 'react-router-dom'
import { assets } from '../assets/assets'
import Loader from "../components/Loader.jsx"
import '../styles/List.css'

import moment from 'moment'
import { useGetownpostQuery, usePublishblogMutation } from '../services/Blogapi'

const List = () => {
  const location = useLocation()

  const {data,isError,isFetching,error}=useGetownpostQuery(null,{
    refetchOnMountOrArgChange:false
  })
  const [publishBlog, { isLoading: isPublishing }] = usePublishblogMutation()

  const handlePublish = async (blogId) => {
    try {
      await publishBlog(blogId).unwrap()
      toast.success('Your story is published.')
    } catch (publishError) {
      toast.error(publishError?.data?.message || 'Could not publish this story.')
    }
  }

  if (isFetching) return <Loader />
  if (isError) return <div className="list list-message" role="alert">{error?.data?.message || 'Your stories could not be loaded.'}</div>

  return (
    <div className="list">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="sidebar-menu">
          <Link to="/dashboard" className={`sidebar-item ${location.pathname === '/dashboard' ? 'active' : ''}`}>
            <img src={assets.home_icon} alt="Dashboard" />
            <span>Dashboard</span>
          </Link>
          <Link to="/add" className={`sidebar-item ${location.pathname === '/add' ? 'active' : ''}`}>
            <img src={assets.add_icon} alt="Add blogs" />
            <span>Add blogs</span>
          </Link>
          <Link to="/list" className={`sidebar-item ${location.pathname === '/list' ? 'active' : ''}`}>
            <img src={assets.list_icon} alt="Blog lists" />
            <span>Blog lists</span>
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <div className="list-content">
        <div className="list-container">
          <h2 className="list-title">All blogs</h2>
          
          {/* Table */}
          <div className="table-wrapper">
            <table className="blog-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>BLOG TITLE</th>
                  <th>DATE</th>
                  <th>STATUS</th>
                  <th>ACTIONS</th>
                </tr>
              </thead>
              <tbody>
                {data?.data?.length ? data.data.map((blog, index) => (
                  <tr key={blog._id}>
                    <td>{index + 1}</td>
                    <td className="blog-title-cell">{blog.title}</td>
                    <td>{moment(blog.createdAt).format("MMM DD YYYY")   }</td>
                    <td>
                      <span className={`status-badge ${blog.ispublished ? 'published' : 'draft'}`}>{blog.ispublished ? 'Published' : 'Draft'}</span>
                    </td>
                    <td>

                      <div className="action-buttons">
                        {blog.ispublished
                          ? <span className="published-label">Live</span>
                          : <button className="publish-btn" type="button" disabled={isPublishing} onClick={() => handlePublish(blog._id)}>Publish</button>}
                      </div>
                    </td>
                  </tr>
                )) : <tr><td className="empty-row" colSpan="5">No stories yet. Your next idea can start here.</td></tr>}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

export default List