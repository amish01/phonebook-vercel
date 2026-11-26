const express = require('express')
const app = express()
const morgan = require('morgan')

app.use(express.json())
app.use(morgan(':method :url :status :res[content-length] - :response-time ms :body'))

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
  }


]
const infoString = `<p>Phone book has info for ${persons.length} people</p>
                     <p>${new Date()}</p>`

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
    response.status(404).send(`<p>Person not found</p>`)
  }  
})

app.delete('/api/persons/:id', (request, response) => {
  const id = request.params.id
  const person = persons.find(p => p.id === id)
  if(person){
    persons = persons.filter(p => p.id !== id)
    response.status(204)
  }else{
    response.status(404).send(`<p>${person.name} has already been removed</p>`)
  }  
})

app.post('/api/persons', (request, response) => {
  const body = request.body
  const duplicateName = persons.some(p => p.name === request.body.name)
  if (!(body.name && body.number)) {
    return response.status(400).json({ 
      error: 'Some content missing or name already exists in phonebook' 
    })
  }else if (duplicateName) {
    response.status(400).json({error: 'Name in phonebook must be unique'})
  }

  const person = {
    name: body.name,
    number: body.number,
    id: Math.round(Math.random() * 10000000),
  }

  persons = persons.concat(person)

  response.json(person)
})






const PORT = 3001
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})