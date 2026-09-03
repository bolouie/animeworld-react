import { useState } from 'react'

function ReviewForm() {
    const [rating, setRating] = useState(5) // controlled select value
    const [comment, setComment] = useState('') // controlled textarea value
    const [feedback, setFeedback] = useState(null) // {type, message} or null

    function handleSubmit(e) {
        e.preventDefault() // stop the page reload

        // guard against blank/whitespace-only comments before the fetch
        if (!comment.trim()) {
            setFeedback({ type: 'error', message: 'Comment cannot be blank' })
            return
        }

        fetch('http://localhost:5000/reviews', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ productId: 1, rating: Number(rating), comment }),
        })
            .then(async (res) => {
                const data = await res.json()
                if (!res.ok) throw new Error(data.error) // 400 -> use the server's message
                return data
            })
            .then((data) => {
                setFeedback({ type: 'success', message: data.message })
                setComment('')
            })
            .catch((err) => setFeedback({ type: 'error', message: err.message }))
    }

    return (
        <form onSubmit={handleSubmit}>
            <label>Rating:
                <select
                    value={rating}
                    onChange={(e) => setRating(e.target.value)}>
                    <option value={1}>1</option>
                    <option value={2}>2</option>
                    <option value={3}>3</option>
                    <option value={4}>4</option>
                    <option value={5}>5</option>
                </select>
            </label>
            <label>Comment:
                <textarea
                    value={comment}
                    onChange={(e) => setComment(e.target.value)} />
            </label>
            <button type="submit">Submit review</button>
            {feedback && <p>{feedback.message}</p>}
        </form>
    )
}

export default ReviewForm