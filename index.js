const mineflayer = require('mineflayer')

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
