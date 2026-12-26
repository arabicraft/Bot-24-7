const mineflayer = require('mineflayer')

const VERSION = '1.20.4' // حط النسخة اللي نجحت معك
const BOTS = ['AFK_Bot', 'AFK_Bot2']

function createBot(username) {
  console.log(username, 'محاولة الاتصال...')
  const bot = mineflayer.createBot({
    host: 'injarnSMP.aternos.me',
    port: 22819,
    username,
    version: VERSION
  })

  let timer

  bot.on('login', () => {
    bot.physicsEnabled = false
  })

  bot.on('spawn', () => {
    bot.physicsEnabled = false
    setTimeout(() => {
      const pass = process.env.BOT_PASS
      bot.chat(`/register ${pass} ${pass}`)
      bot.chat(`/login ${pass}`)
    }, 3000)
    console.log(username, 'دخل العالم')
    timer = setInterval(() => bot.swingArm(), 30000)
  })

  bot.on('kicked', (reason) => console.log(username, 'انطرد:', JSON.stringify(reason)))
  bot.on('end', (reason) => {
    clearInterval(timer)
    console.log(username, 'انقطع الاتصال:', reason)
    setTimeout(() => createBot(username), 10000)
  })
  bot.on('error', console.log)
}

BOTS.forEach((name, i) => setTimeout(() => createBot(name), i * 5000))
