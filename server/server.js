const express = require('express')
const cors = require('cors')
const fs = require('fs')

const app = express()
const PORT = 5000

app.use(cors())
app.use(express.json())

const QUESTIONS = [
  {
    question: 'Koji je glavni grad Francuske?',
    answers: ['Berlin', 'Madrid', 'Pariz', 'Rim'],
    correct: 'Pariz'
  },
  {
    question: 'Koliko je 5 + 7?',
    answers: ['10', '12', '14', '15'],
    correct: '12'
  },
  {
    question: 'Koji programski jezik koristimo u React-u?',
    answers: ['Python', 'JavaScript', 'C++', 'Java'],
    correct: 'JavaScript'
  },
  {
    question: 'HTML služi za?',
    answers: ['Dizajn', 'Bazu podataka', 'Strukturu stranice', 'Server'],
    correct: 'Strukturu stranice'
  },
  {
    question: 'CSS koristimo za?',
    answers: ['Stilove', 'Backend', 'Server', 'Bazu'],
    correct: 'Stilove'
  }
]

app.get('/questions', (req, res) => {
    res.json(QUESTIONS)
  })
  
app.get('/scores', (req, res) => {
    const data = fs.readFileSync('scores.json')
    const scores = JSON.parse(data)
  
    scores.sort((a, b) => b.score - a.score)
  
    res.json(scores)
  })
  
app.post('/scores', (req, res) => {
    const newScore = req.body
  
    const data = fs.readFileSync('scores.json')
    const scores = JSON.parse(data)
  
    scores.push(newScore)

    fs.writeFileSync('scores.json', JSON.stringify(scores, null, 2))

    res.json({ message: 'Rezultat sacuvan!' })
  })
  
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
  })