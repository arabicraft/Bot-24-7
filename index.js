const mineflayer = require('mineflayer')
const http = require('http')

http.createServer((req, res) => res.end('OK'))
  .listen(process.env.PORT || 3000)

function createBot() {
  const bot = mineflayer.createBot({
    host: 'injarnSMP.aternos.me:22819',
    port: 22819,
    username: 'AFK_Bot',
    version: '1.21.4'
  })

  bot.on('spawn', () => {
    setInterval(() => {
      bot.setControlState('jump', true)
      setTimeout(() => bot.setControlState('jump', false), 500)
    }, 30000)
  })

  bot.on('end', () => setTimeout(createBot, 10000))
  bot.on('error', console.log)
}

createBot()
