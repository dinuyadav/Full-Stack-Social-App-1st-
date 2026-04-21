import React from 'react'
import { useState, useEffect } from 'react'
import axios from "axios"

const Feed = () => {


    const [posts, setPosts] = useState([
        {
            _id:"1",
            image: "https://plus.unsplash.com/premium_photo-1732668021643-caefbf198a2d?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxMnx8fGVufDB8fHx8fA%3D%3D",
            caption: "Hello My name is Dinu ydv",
        }
    ])

    useEffect(() => {
        axios.get("http://localhost:3000/posts")
        .then((res)=>{

            setPosts(res.data.posts)
           
        })
    },[])

  return (
    <section className='feed-section'>
        {
            posts.length > 0 ? (
                posts.map((post) => (
                    <div key ={post._id} className='post-card' >
                        <img src = {post.image} alt={post.caption} />
                        <p>{post.caption}</p>
                    </div>
                ))
            ) : (
                <h1>No posts Available</h1>

            )
        }
    </section>
  )
}

export default Feed
