const mineflayer = require('mineflayer')

function createBot() {
  console.log('محاولة الاتصال...')
  const bot = mineflayer.createBot({
    host: 'injarnSMP.aternos.me',
    port: 22819,
    username: 'AFK_Bot',
    version: '1.21.4'
  })

  bot.on('login', () => console.log('تم تسجيل الدخول'))

  bot.on('spawn', () => {
    console.log('البوت دخل العالم')
    setInterval(() => {
      bot.setControlState('jump', true)
      setTimeout(() => bot.setControlState('jump', false), 500)
    }, 30000)
  })

  bot.on('kicked', (reason) => console.log('انطرد:', reason))
  bot.on('end', (reason) => {
    console.log('انقطع الاتصال:', reason)
    setTimeout(createBot, 10000)
  })
  bot.on('error', console.log)
}

createBot()
