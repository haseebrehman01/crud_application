import React, { useEffect, useState } from 'react'
import { getPost , DeletePost } from '../API/PostApi'

function Posts() {
        const [data, setData] = useState([])
      const GetData = async ()=>{
    try {
      const res = await getPost()
      setData(res.data);
      
    } catch (error) {
      console.log("Error " , error);
    }
  }
  useEffect(()=>{
    GetData()
  },[])

  const handleDelete = async (id) => {
    try {
      const res = await DeletePost(id); // 👈 call API function
      if (res.status === 200) {
        const newUpdatedData = data.filter((curElem) => curElem.id !== id);
        setData(newUpdatedData);
      }
    } catch (error) {
      console.log("Error", error);
    }
  };
  return (
    <>

      <section className="section-post">
        <ol>
          {data.map((curElem) => {
            const { id, body, title } = curElem;
            return (
              <li key={id}>
                <p>Title: {title}</p>
                <p>Body: {body}</p>
                <button >Edit</button>
                <button
                onClick={()=>handleDelete(id)}
                  className="btn-delete"
                >
                  Delete
                </button>
              </li>
            );
          })}
        </ol>
      </section>
    </>
  )
}

export default Posts