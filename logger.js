import winston from "winston";

const logger = winston.createLogger({
  level: "info",
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.printf(
      ({ level, message, timestamp }) =>
        `${timestamp} [${level.toUpperCase()}]: ${message}`
    )
  ),
  transports: [
    new winston.transports.Console(), 
    new winston.transports.File({ filename: "errors.log", level: "error" }), 
    new winston.transports.File({ filename: "requests.log", level: "info" }), 
  ],
});

export default logger;
