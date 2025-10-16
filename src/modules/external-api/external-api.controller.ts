import { Request, Response } from 'express';
import { externalApiService } from './external-api.service';
import { InfocamereApiRequest, InfocamereApiError } from './external-api.interface';

export class ExternalApiController {
  async getInfocamereDocument(req: Request, res: Response): Promise<void> {
    try {
      const { nRea, cciaa, documento } = req.query as unknown as InfocamereApiRequest;

      if (!nRea || !cciaa || !documento) {
        res.status(400).json({
          success: false,
          message: 'Missing required parameters: nRea, cciaa, documento',
        });
        return;
      }

      const result = await externalApiService.getInfocamereDocument({
        nRea: nRea as string,
        cciaa: cciaa as string,
        documento: documento as string,
      });

      res.status(200).json({
        success: true,
        data: result.data,
        contentType: result.contentType,
        statusCode: result.statusCode,
      });
    } catch (error) {
      const apiError = error as InfocamereApiError;
      res.status(apiError.statusCode || 500).json({
        success: false,
        message: apiError.message || 'Internal server error',
        details: apiError.details,
      });
    }
  }

  async healthCheck(req: Request, res: Response): Promise<void> {
    try {
      const isHealthy = await externalApiService.healthCheck();
      
      if (isHealthy) {
        res.status(200).json({
          success: true,
          message: 'External API service is healthy',
        });
      } else {
        res.status(503).json({
          success: false,
          message: 'External API service is not configured properly',
        });
      }
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Health check failed',
        error: error instanceof Error ? error.message : 'Unknown error',
      });
    }
  }
}

export const externalApiController = new ExternalApiController();
