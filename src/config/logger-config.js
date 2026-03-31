const {createLogger, format, transports} = require('winston')
const {combine, timestamp, label, printf} = format

const customFormat = printf(({ level, message, label, timestamp, ...meta }) => {
    let metaText = '';

    if (Object.keys(meta).length) {
        metaText = Object.entries(meta)
            .map(([key, value]) => `${key}=${value}`)
            .join(' ');
    }

    return `${timestamp} [${label}] ${level}: ${message} ${metaText}`;
});

const logger = createLogger({
    format: combine(
        label({ label: 'Flight Booking' }),
        timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
        customFormat
    ),
    transports: [
        new transports.Console(),
        new transports.File({
            filename: 'logs/info.log',
            level: 'info',
            // format: format.json() // better for production logs
        })
    ]
});
module.exports = logger