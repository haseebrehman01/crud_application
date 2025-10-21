// React se required hooks import kar rahe hain
import React, { useEffect, useState } from 'react'

// Apne API helper functions import kar rahe hain
import { getPost , DeletePost } from '../API/PostApi'
import Form from './Form'

function Posts() {

  // useState se ek state bana rahe hain jisme hum API ka data store karenge
  const [data, setData] = useState([])

  // ✅ Ye function API se saare posts fetch karega
  const GetData = async () => {
    try {
      const res = await getPost()   // getPost() se GET request send kar rahe hain
      setData(res.data)             // response ka data state me set kar diya
    } catch (error) {
      console.log("Error ", error); // agar koi error aaya toh console me print karega
    }
  }

  // ✅ useEffect ka use karke hum component mount hone par data fetch karte hain
  useEffect(() => {
    GetData() // function ko call karte hi data fetch ho jata hai
  }, [])

  // ✅ handleDelete function ek post delete karne ke liye
  const handleDelete = async (id) => {
    try {
      // DeletePost(id) API call karte hain jisme specific post ka id bhejte hain
      const res = await DeletePost(id)

      // Agar API ne 200 (success) return kiya
      if (res.status === 200) {

        // filter() se wo post hata dete hain jiska id match kar gaya
        const newUpdatedData = data.filter((curElem) => curElem.id !== id)

        // State update karte hain taake UI se post turant remove ho jaye
        setData(newUpdatedData)
      }
    } catch (error) {
      console.log("Error", error)
    }
  }

  // ✅ UI (component rendering)
  return (
    <>
    <section className='section-form'>
<Form data={data} setData={setData}/>
    </section>
      <section className="section-post">
        <ol>
          {/* data.map() se saare posts loop karke show karte hain */}
          {data.map((curElem) => {
            const { id, body, title } = curElem; // destructuring se data nikal rahe hain

            return (
              <li key={id}>
                {/* Post title aur body dikhate hain */}
                <p>Title: {title}</p>
                <p>Body: {body}</p>

                {/* Edit button (abhi functionality nahi di gayi) */}
                <button>Edit</button>

                {/* Delete button jo click hone par handleDelete() call karega */}
                <button
                  onClick={() => handleDelete(id)}
                  className="btn-delete"
                >
                  Delete
                </button>
              </li>
            )
          })}
        </ol>
      </section>
    </>
  )
}

// ✅ Component export kar rahe hain taake dusre files me use ho sake
export default Posts
