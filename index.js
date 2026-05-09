const validator = require('validator');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const winston = require('winston');

const logger = winston.createLogger({
  transports: [
    new winston.transports.Console(),
    new winston.transports.File({ filename: 'security.log' })
  ]
});

const email = "test@example.com";
if (!validator.isEmail(email)) {
  logger.error('Invalid email');
} else {
  logger.info('Email valid: ' + email);
}

async function hashPassword() {
  const password = "myPassword123";
  const hashed = await bcrypt.hash(password, 10);
  logger.info('Password hashed: ' + hashed);
}

hashPassword();
logger.info('Security measures applied!');
