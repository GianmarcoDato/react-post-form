import { useState } from 'react'


function App() {
  const [author, setAuthor] = useState("")
  const [title, setTitle] = useState("")
  const [body, setBody] = useState("")
  const [isPublic, setIsPublic] = useState("")

  return (
    <>
      <div>
        <ul>
          <li>Author: {author}</li>
          <li>Title:{title}</li>
          <li>Body:{body}</li>
          <li>IsPublic:{isPublic}</li>
        </ul>
      </div>
    </>
  )
}

export default App
