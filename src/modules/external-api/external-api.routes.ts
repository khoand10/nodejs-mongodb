import { Router } from 'express';
import { externalApiController } from './external-api.controller';
import { validateInfocamereRequest } from './external-api.validation';
import { validate } from '../../shared/middleware/validation.middleware';

const router = Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     InfocamereRequest:
 *       type: object
 *       properties:
 *         nRea:
 *           type: string
 *           description: Number REA
 *           example: "410952"
 *         cciaa:
 *           type: string
 *           description: Camera di Commercio code
 *           example: "BO"
 *         documento:
 *           type: string
 *           description: Document type
 *           example: "VATTU"
 *     InfocamereResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *         data:
 *           type: string
 *           description: XML response from Infocamere API
 *         contentType:
 *           type: string
 *         statusCode:
 *           type: number
 *     ApiError:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *         message:
 *           type: string
 *         details:
 *           type: object
 */

/**
 * @swagger
 * /api/v1/external/infocamere/document:
 *   get:
 *     summary: Get document from Infocamere API
 *     tags: [External API]
 *     parameters:
 *       - in: query
 *         name: nRea
 *         required: true
 *         schema:
 *           type: string
 *         description: Number REA
 *         example: "410952"
 *       - in: query
 *         name: cciaa
 *         required: true
 *         schema:
 *           type: string
 *         description: Camera di Commercio code
 *         example: "BO"
 *       - in: query
 *         name: documento
 *         required: true
 *         schema:
 *           type: string
 *         description: Document type
 *         example: "VATTU"
 *     responses:
 *       200:
 *         description: Document retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/InfocamereResponse'
 *       400:
 *         description: Bad request - missing parameters
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ApiError'
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ApiError'
 */
router.get(
  '/infocamere/document',
  validate(validateInfocamereRequest),
  externalApiController.getInfocamereDocument
);

/**
 * @swagger
 * /api/v1/external/health:
 *   get:
 *     summary: Check external API service health
 *     tags: [External API]
 *     responses:
 *       200:
 *         description: Service is healthy
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *       503:
 *         description: Service is not configured properly
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ApiError'
 */
router.get('/health', externalApiController.healthCheck);

export { router as externalApiRoutes };
