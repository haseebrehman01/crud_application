// axios ko import kar rahe hain HTTP requests bhejne ke liye
import axios from "axios";

// ✅ API instance create kar rahe hain jisme base URL fix hai
// ab har request mein hume poora URL likhne ki zarurat nahi padegi
const api = axios.create({
    baseURL: "https://jsonplaceholder.typicode.com"
})

// ✅ GET Method
// Ye function API se saare posts (JSONPlaceholder ke fake posts) fetch karega
export const getPost = () => {
    // "/posts" endpoint pe GET request bhejta hai
    return api.get("/posts");
}

// ✅ DELETE Method
// Ye function kisi specific post ko delete karne ke liye use hota hai
export const DeletePost = (id) => {
    // `/posts/${id}` endpoint pe DELETE request bhejta hai
    // example: DELETE https://jsonplaceholder.typicode.com/posts/3
    return api.delete(`/posts/${id}`);
}
// ✅ ADD Method
export const AddPost = (post) => {
  return api.post("/posts", post);
};