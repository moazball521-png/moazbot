const mineflayer = require('mineflayer')

const bots = {}

function createBot(id, ip, port, username) {
  const bot = mineflayer.createBot({
    host: ip,
    port: parseInt(port),
    username: username,
    version: false
  })

  bots[id].bot = bot
  bots[id].logs.push("⏳ جاري الدخول...")

   bot.on('spawn', () => {
    bots[id].logs.push("✅ دخل السيرفر")

    // حركة ذكية
    bot.moveInterval = setInterval(() => {
      bot.setControlState('forward', true)
      setTimeout(() => bot.setControlState('forward', false), 2000)

      bot.setControlState('jump', true)
      setTimeout(() => bot.setControlState('jump', false), 500)

      bot.look(Math.random() * Math.PI * 2, 0)
    }, 15000)
  })

  bot.on('end', () => {
    bots[id].logs.push("⚠️ خرج - إعادة الاتصال...")
    clearInterval(bot.moveInterval)

    setTimeout(() => {
      if (bots[id]) {
        createBot(id, ip, port, username)
      }
    }, 5000)
  })

  bot.on('error', err => {
    bots[id].logs.push("❌ Error: " + err.message)
  })
}

function startBot(id, ip, port, username) {
  if (bots[id]) return

  bots[id] = {
    ip,
    port,
    username,
    bot: null,
    logs: []
  }

  createBot(id, ip, port, username)
}

function stopBot(id) {
  if (bots[id]) {
    bots[id].bot.quit()
    delete bots[id]
  }
}

function getBots() {
  return Object.keys(bots).map(id => ({
    id,
    username: bots[id].username,
    ip: bots[id].ip,
    logs: bots[id].logs.slice(-5)
  }))
}

module.exports = { startBot, stopBot, getBots }