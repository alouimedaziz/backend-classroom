import express from 'express'
const app = express()
app.use(express.json())
app.get('/', (req, res) => {
  res.send('Hello, from the classroom api!')
})
app.listen(8000, () => {
  console.log('Server is running on http://localhost:3000')
})