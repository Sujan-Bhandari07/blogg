import moment from 'moment'
import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { useParams } from 'react-router-dom'
import gradient from "../assets/gradientBackground.png"
import { useGetidpostMutation, useSendcommentMutation } from '../services/Blogapi.jsx'
import "../styles/Blog.css"
import Loader from '../components/Loader.jsx'
import userIcon from '../assets/user_icon.svg'
const Blog = () => {


  const{id}= useParams()
  console.log(id)


  const [first, setfirst] = useState("")

const [bid, { data: blogData, isLoading: isBlogLoading, isError: isBlogError, error: blogError }] = useGetidpostMutation()
const [sid, { isLoading: isSending }] = useSendcommentMutation()


const handlec = async ()=>{
  if (!first.trim()) return
  try {
    await sid({blogid:id,message:first}).unwrap()
    setfirst("")
    // Refetch blog data to get updated comments
    bid({ blogid: id })
    toast.success("Commented")
  } catch (error) {
    toast.error(error?.data?.message || "Failed to post comment")
  }

}


useEffect(() => {
  bid({ blogid: id })
}, [id, bid])

if (isBlogLoading || !blogData) return <Loader />
if (isBlogError) return <div className="blog-message" role="alert">{blogError?.data?.message || 'This story could not be loaded.'}</div>

  return (
<div className="blog">
  <div className="post">
    <div className="top">
      <img className="post-glow" src={gradient} alt="" aria-hidden="true" />
      <div className="publis">{blogData?.data?.category} · {blogData?.data?.updatedAt && moment(blogData.data.updatedAt).format('MMM D, YYYY')}</div>
      <h1 className="post-title">{blogData?.data?.title}</h1>
      <p className="subtitle">{blogData?.data?.subtitle}</p>
      <div className="author">{blogData?.data?.author?.fullname}</div>
    </div>
    <div className="middle">
      <img className='ayp' src={blogData?.data?.image} alt={blogData?.data?.title || ''} />
      <div className="description">{blogData?.data?.description}</div>
    </div>
    <div className="bottom">
      <div className="commentbox">

        <div className="commentcount">Comments({blogData?.data?.comments?.length || 0})</div>
<div className="comments">
  
  {blogData?.data?.comments?.map((item)=>(
    <div className="comment" key={item._id}>
      <img  className="commentuserprof" src={item.sender?.profilepic || userIcon} alt="" />
    <div className="aaa">

    <div className="commentuser">{item.sender?.fullname || 'Reader'}</div>
    <div className="message">{item.message}</div>
    </div>
    <div className="time">{moment(item.createdAt).fromNow()}</div>
  </div>
  ))}
  
</div>
<div className="sendcomment">
  <p></p>
  <textarea aria-label="Write a comment" value={first} onChange={(e)=>setfirst(e.target.value)} />
  <button type="button" disabled={isSending || !first.trim()} onClick={handlec}>{isSending ? 'Sending…' : 'Post comment'}</button>

</div>
      </div>
    </div>
  </div>
</div>
  )
}

export default Blog