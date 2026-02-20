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
				<input type="text" value={author} />
				<input type="text" value={title} />
				<input type="text" value={body} />
				<input type="text" value={isPublic} />

			</div>

		</>
	)
}



export default App
