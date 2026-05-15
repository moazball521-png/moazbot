async function start() {
  const id = document.getElementById('id').value
  const ip = document.getElementById('ip').value
  const port = document.getElementById('port').value
  const name = document.getElementById('name').value

  await fetch('/start', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({ id, ip, port, name })
  })

  loadBots()
}

async function stop(id) {
  await fetch('/stop', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({ id })
  })

  loadBots()
}

async function loadBots() {
  const res = await fetch('/bots')
  const bots = await res.json()

  const div = document.getElementById('bots')
  div.innerHTML = ''

  bots.forEach(bot => {
    div.innerHTML += `
      <div class="bot">
        <h3>${bot.id} - ${bot.username}</h3>
        <p>${bot.ip}</p>
        <button onclick="stop('${bot.id}')">⛔ إيقاف</button>
        <pre>${bot.logs.join("\n")}</pre>
      </div>
    `
  })
}

setInterval(loadBots, 3000)
loadBots()