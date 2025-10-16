import { query } from 'express-validator';

export const validateInfocamereRequest = [
  query('nRea')
    .notEmpty()
    .withMessage('nRea is required')
    .isString()
    .withMessage('nRea must be a string')
    .isLength({ min: 1, max: 20 })
    .withMessage('nRea must be between 1 and 20 characters'),

  query('cciaa')
    .notEmpty()
    .withMessage('cciaa is required')
    .isString()
    .withMessage('cciaa must be a string')
    .isLength({ min: 1, max: 10 })
    .withMessage('cciaa must be between 1 and 10 characters'),

  query('documento')
    .notEmpty()
    .withMessage('documento is required')
    .isString()
    .withMessage('documento must be a string')
    .isLength({ min: 1, max: 50 })
    .withMessage('documento must be between 1 and 50 characters'),
];
