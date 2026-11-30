const express = require('express')
const app = express()
const morgan = require('morgan')
const cors = require('cors')

app.use(express.json())
app.use(cors())
app.use(morgan(':method :url :status :res[content-length] - :response-time ms :body'))
app.use(express.static('public'))

morgan.token('body', function getbodyString (req) {
  return JSON.stringify(req.body)
})
 


let persons = [
  { 
    "id": "1",
    "name": "Arto Hellas", 
    "number": "040-123456"
  },
  { 
    "id": "2",
    "name": "Ada Lovelace", 
    "number": "39-44-5323523"
  },
  { 
    "id": "3",
    "name": "Dan Abramov", 
    "number": "12-43-234345"
  },
  { 
    "id": "4",
    "name": "Mary Poppendieck", 
    "number": "39-23-6423122"
  },
  { 
    "id": "5",
    "name": "Alan Turing", 
    "number": "50-25-6574423"
  },
  { 
    "id": "6",
    "name": "Alan2 Turing2", 
    "number": "50-25-6574423"
  },
  { 
    "id": "7",
    "name": "Alan3 Turing3", 
    "number": "50-25-6574423"
  },
  { 
    "id": "8",
    "name": "Aminu Abubakar", 
    "number": "20-25-648899999"
  }


]
const infoString = `<p>Phone book has info for ${persons.length} people</p>
                     <p>${new Date()}</p>`

// app.get('/', (request, response) => {
//   response.send(public/index.html)
//   //res.sendFile(path.join(process.cwd(), 'public', 'index.html'));
// })

app.get('/api/persons', (request, response) => {
  response.json(persons)
})

app.get('/info', (request, response) => {
  response.send(infoString)
})

app.get('/api/persons/:id', (request, response) => {
  const id = request.params.id
  const person = persons.find(p => p.id === id)
  if(person){
    response.json(person)
  }else{
    response.status(404).send(`<p>Resource not found</p>`)
  }  
})

app.delete('/api/persons/:id', (request, response) => {
  const id = request.params.id
  console.log(id)
  const person = persons.find(p => p.id === id)
  console.log(person)
  if(person){
    persons = persons.filter(p => p.id !== id)
    response.status(204).send()
  }else{
    response.status(404).end()
  }  
})

app.post('/api/persons', (request, response) => {
  const body = request.body
  const duplicateName = persons.some(p => p.name === body.name)
  if (!(body.name && body.number)) {
    return response.status(400).json({ 
      error: 'Some content missing or name already exists in phonebook' 
    })
  }else if (duplicateName) {
    response.status(400).json({error: `${body.name} in phonebook must be unique`})
  }

  const person = {
    name: body.name,
    number: body.number,
    id: Math.round(Math.random() * 10000000),
  }

  persons = persons.concat(person)

  response.json(person)
})






//const PORT = 3001
const PORT = process.env.PORT || 3001
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})

module.exports = app