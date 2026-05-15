const express = require('express')
const path = require('path')
require('./keep_alive')

const { startBot, stopBot, getBots } = require('./bot')

const app = express()
app.use(express.json())
app.use(express.static(path.join(__dirname, 'public')))

app.post('/start', (req, res) => {
  const { id, ip, port, name } = req.body
  startBot(id, ip, port, name)
  res.send('started')
})

app.post('/stop', (req, res) => {
  stopBot(req.body.id)
  res.send('stopped')
})

app.get('/bots', (req, res) => {
  res.json(getBots())
})

app.listen(3000, () => {
  console.log('🚀 Running...')
})