const mineflayer = require('mineflayer')

function createBot() {
  console.log('محاولة الاتصال...')
  const bot = mineflayer.createBot({
    host: 'injarnSMP.aternos.me',
    port: 22819,
    username: 'AFK_Bot',
    version: '1.21.1'
  })

  bot.on('login', () => {
    bot.physicsEnabled = false
    console.log('تم تسجيل الدخول')
  })

  bot.on('spawn', () => {
    bot.physicsEnabled = false
    console.log('البوت دخل العالم')
    setInterval(() => {
      bot.swingArm()
    }, 30000)
  })

  bot.on('kicked', (reason) => console.log('انطرد:', JSON.stringify(reason)))
  bot.on('end', (reason) => {
    console.log('انقطع الاتصال:', reason)
    setTimeout(createBot, 10000)
  })
  bot.on('error', console.log)
}

createBot()
