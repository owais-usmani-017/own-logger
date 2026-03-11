const fs = require("fs")
const os = require("os")

const eventEmitter = require("events")

class Logger extends eventEmitter{
    log(message){
        this.emit('message' , {message})
    }
}

const logger = new Logger()
const logfile = './eventlog.txt'

const logToFile = (event)=>{
    const logmessage = `${new Date().toISOString()} : ${event.message}\n`;
    fs.appendFileSync(logfile , logmessage)
}

logger.on('message' , logToFile)

setInterval(() => {
    const memoryUsage = (os.freemem()/os.totalmem())*100

    logger.log(`current memory usage : ${memoryUsage.toFixed(2)}`)
}, 3000);

logger.log('application started')
logger.log('application event occures')