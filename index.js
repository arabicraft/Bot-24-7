const mineflayer = require('mineflayer')

const VERSION = '1.21.1' // حط النسخة اللي نجحت معك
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
  bot.on('spawn', () => {
    console.log(username, 'دخل العالم')
    timer = setInterval(() => {
      bot.setControlState('jump', true)
      setTimeout(() => bot.setControlState('jump', false), 500)
    }, 30000)
  })

  bot.on('kicked', (reason) => console.log(username, 'انطرد:', JSON.stringify(reason)))
  bot.on('end', (reason) => {
    clearInterval(timer)
    console.log(username, 'انقطع الاتصال:', reason)
    setTimeout(() => createBot(username), 10000)
  })
  bot.on('error', console.log)
}

// فاصل 5 ثواني بين كل بوت عشان السيرفر ما يرفض الاتصالات السريعة
BOTS.forEach((name, i) => setTimeout(() => createBot(name), i * 5000))
