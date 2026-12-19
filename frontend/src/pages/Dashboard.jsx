import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { assets } from '../assets/assets'
import '../styles/Dashboard.css'
import moment from 'moment'
import toast from 'react-hot-toast'
import { useGetownpostQuery, usePublishblogMutation } from '../services/Blogapi'

const Dashboard = () => {
  const location = useLocation()
  const { data, isLoading, isError, error } = useGetownpostQuery()
  const [publishBlog, { isLoading: isPublishing }] = usePublishblogMutation()
  const blogs = data?.data || []
  const stats = {
    blogs: blogs.length,
    published: blogs.filter((blog) => blog.ispublished).length,
    drafts: blogs.filter((blog) => !blog.ispublished).length
  }

  const handlePublish = async (blogId) => {
    try {
      await publishBlog(blogId).unwrap()
      toast.success('Your story is published.')
    } catch (publishError) {
      toast.error(publishError?.data?.message || 'Could not publish this story.')
    }
  }

  return (
    <div className="dashboard">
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

      <div className="dashboard-content">
        <div className="dashboard-container">
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon blogs-icon">
                <img src={assets.dashboard_icon_1} alt="Blogs" />
              </div>
              <div className="stat-info">
                <h3 className="stat-number">{stats.blogs}</h3>
                <p className="stat-label">Blogs</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon comments-icon">
                <img src={assets.dashboard_icon_2} alt="Published" />
              </div>
              <div className="stat-info">
                <h3 className="stat-number">{stats.published}</h3>
                <p className="stat-label">Published</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon drafts-icon">
                <img src={assets.dashboard_icon_3} alt="Drafts" />
              </div>
              <div className="stat-info">
                <h3 className="stat-number">{stats.drafts}</h3>
                <p className="stat-label">Drafts</p>
              </div>
            </div>
          </div>

          <div className="latest-blogs-section">
            <div className="section-header">
              <img src={assets.dashboard_icon_4} alt="Latest Blogs" />
              <h2>Latest Blogs</h2>
            </div>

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
                  {isLoading
                    ? <tr><td className="empty-row" colSpan="5">Loading your stories…</td></tr>
                    : isError
                      ? <tr><td className="empty-row" colSpan="5">{error?.data?.message || 'Your stories could not be loaded.'}</td></tr>
                      : blogs.length === 0
                        ? <tr><td className="empty-row" colSpan="5">No stories yet. Start by writing your first one.</td></tr>
                        : blogs.slice(0, 5).map((blog, index) => (
                    <tr key={blog._id}>
                      <td>{index + 1}</td>
                      <td className="blog-title-cell"><Link to={`/blog/${blog._id}`}>{blog.title}</Link></td>
                      <td>{moment(blog.createdAt).format('MMM DD, YYYY')}</td>
                      <td>
                        <span className={`status-badge ${blog.ispublished ? 'published' : 'draft'}`}>{blog.ispublished ? 'Published' : 'Draft'}</span>
                      </td>
                      <td>
                        <div className="action-buttons">
                          {!blog.ispublished && <button className="publish-btn" disabled={isPublishing} onClick={() => handlePublish(blog._id)}>Publish</button>}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard