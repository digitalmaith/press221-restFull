// src/utils/AppError.js

export class AppError extends Error {
  /**
   * @param {string} message  Message d'erreur lisible
   * @param {number} statusCode  Code HTTP (400, 404, 409…)
   */
  constructor(message, statusCode = 500) {
    super(message);
    this.name = "AppError";
    this.statusCode = statusCode;
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }
}
