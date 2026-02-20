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
			<div>
				<input type="text" value={author} onChange={e => { setAuthor(e.target.value) }} />
				<input type="text" value={title} onChange={e => { setTitle(e.target.value) }} />
				<input type="text" value={body} onChange={e => { setBody(e.target.value) }} />
				<input type="text" value={isPublic} onChange={e => { setIsPublic(e.target.value) }} />

			</div>

		</>
	)
}



export default App
