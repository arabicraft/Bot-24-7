const mineflayer = require('mineflayer')

const VERSION = '1.20.4' // النسخة اللي تشتغل عندك
const BOTS = ['AFK_Bot', 'AFK_Bot2']
const PASS = process.env.BOT_PASS

function createBot(username) {
  console.log(username, 'محاولة الاتصال...')
  const bot = mineflayer.createBot({
    host: 'injarnSMP.aternos.me',
    port: 22819,
    username,
    version: VERSION
  })

  let swing
  const timers = []

  bot.on('login', () => { bot.physicsEnabled = false })

  bot.once('spawn', () => {
    bot.physicsEnabled = false
    console.log(username, 'دخل العالم، كلمة السر موجودة:', Boolean(PASS))
    timers.push(setTimeout(() => bot.chat(`/register ${PASS} ${PASS}`), 2000))
    timers.push(setTimeout(() => bot.chat(`/login ${PASS}`), 5000))
    swing = setInterval(() => bot.swingArm(), 30000)
  })

  bot.on('messagestr', (msg) => console.log(username, 'السيرفر:', msg))
  bot.on('kicked', (reason) => console.log(username, 'انطرد:', JSON.stringify(reason)))
  bot.on('end', () => {
    clearInterval(swing)
    timers.forEach(clearTimeout)
    setTimeout(() => createBot(username), 30000)
  })
  bot.on('error', console.log)
}

BOTS.forEach((name, i) => setTimeout(() => createBot(name), i * 15000))
