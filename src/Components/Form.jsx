import React, { useState } from 'react'
import { AddPost } from '../API/PostApi';

function Form({ data, setData }) {

  // ✅ Local state to store input field values (title & body)
  const [addPost, setAddPost] = useState({
    title: "",
    body: ""
  });

  // 🧩 Handle form submission
  const SubmitForm = async (e) => {
    e.preventDefault(); // Prevent page reload on submit

    // 🔥 Send post data to API
    const res = await AddPost(addPost);

    // ✅ If post created successfully (status code 201)
    if (res.status === 201) {

      // 🆕 Add new post at the top of the existing posts
      setData([res.data, ...data]);

      // 🧹 Clear input fields after successful submission
      setAddPost({
        title: "",
        body: ""
      });
    }
  }

  return (
    // 🧾 Form element to collect title & body
    <form onSubmit={SubmitForm}>
      {/* Title Input */}
      <div>
        <label htmlFor="title"></label>
        <input
          type="text"
          autoComplete="off"
          id="title"
          name="title"
          placeholder="Add Title"
          value={addPost.title}
          onChange={(e) => {
            // ⚙️ Update state dynamically based on input name
            const name = e.target.name;
            const value = e.target.value;
            setAddPost({ ...addPost, [name]: value });
          }}
        />
      </div>

      {/* Body Input */}
      <div>
        <label htmlFor="body"></label>
        <input
          type="text"
          autoComplete="off"
          placeholder="Add Post"
          id="body"
          name="body"
          value={addPost.body}
          onChange={(e) => {
            const name = e.target.name;
            const value = e.target.value;
            setAddPost({ ...addPost, [name]: value });
          }}
        />
      </div>

      {/* Submit Button */}
      <button type="submit">
        Add
      </button>
    </form>
  )
}

export default Form
