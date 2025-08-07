import winston from "winston";
import 'winston-daily-rotate-file';

const options = {
  console: {
    level: 'debug',
    handleExceptions: true,
    json: false,
    colorize: true,
  },
  dailyRotate: {
    filename: 'application-%DATE%.log',
    datePattern: 'YYYY-MM-DD',
    maxFiles: '14d',
    dirname: './logs'
  }
};

const jsonFormat = winston.format((info) => {
  info.NODE_ENV = process.env.NODE_ENV || "local";
  return info;
});

const logger = winston.createLogger({
  levels: winston.config.npm.levels,
  format: winston.format.combine(
    jsonFormat(),
    winston.format.timestamp(),
    winston.format.json(),
  ),
  transports: [
    new winston.transports.DailyRotateFile(options.dailyRotate),
    new winston.transports.Console(options.console)
  ],
  exitOnError: false
})

export default logger;