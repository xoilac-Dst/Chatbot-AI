import { createRestClient } from "./api"

// Định nghĩa interface cho dữ liệu
interface User {
  id: number
  name: string
  email: string
}

interface Post {
  id: number
  title: string
  body: string
  userId: number
}

// Tạo client instance
const api = createRestClient('https://jsonplaceholder.typicode.com')

// Sử dụng
async function fetchData() {
  try {
    // Lấy user với type safety
    const { data } = await api.get<User>('/users')
    console.log('User:', data)
    
  } catch (error) {
    console.error('Error:', error)
  }
}

fetchData()