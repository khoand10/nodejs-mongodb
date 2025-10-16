import axios, { AxiosResponse, AxiosError } from 'axios';
import { config } from '../../config/env.config';
import {
  InfocamereApiRequest,
  InfocamereApiResponse,
  InfocamereApiError,
  ExternalApiConfig
} from './external-api.interface';

export class ExternalApiService {
  private readonly apiConfig: ExternalApiConfig;
  private readonly apiPaths = {
    document: '/aiws/rest/registroimprese/output/impresa/documento/nrea/xml',
    // Add more API paths here as needed
    // search: '/aiws/rest/registroimprese/search',
    // company: '/aiws/rest/registroimprese/output/impresa/company',
  };

  constructor() {
    this.apiConfig = config.external.infocamere;
  }

  private buildUrl(path: string, params?: Record<string, string>): string {
    let url = `${this.apiConfig.baseUrl}${path}`;
    
    if (params) {
      const queryString = new URLSearchParams(params).toString();
      url += `?${queryString}`;
    }
    
    return url;
  }

  async getInfocamereDocument(params: InfocamereApiRequest): Promise<InfocamereApiResponse> {
    const { nRea, cciaa, documento } = params;
    
    return this.makeInfocamereRequest(this.apiPaths.document, {
      nRea,
      cciaa,
      documento,
    });
  }

  async healthCheck(): Promise<boolean> {
    try {
      if (!this.apiConfig.username || !this.apiConfig.password) {
        throw new Error('API credentials not configured');
      }
      return true;
    } catch (error) {
      return false;
    }
  }

  // Helper method for making authenticated requests to any Infocamere API endpoint
  private async makeInfocamereRequest(path: string, params?: Record<string, string>): Promise<InfocamereApiResponse> {
    try {
      const url = this.buildUrl(path, params);
      
      const response: AxiosResponse<string> = await axios.get(url, {
        headers: {
          'username': this.apiConfig.username,
          'password': this.apiConfig.password,
          'Accept': 'application/xml',
        },
        responseType: 'text',
        timeout: 30000,
      });

      return {
        data: response.data,
        contentType: response.headers['content-type'] || 'application/xml',
        statusCode: response.status,
      };
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const axiosError = error as AxiosError;
        const errorResponse: InfocamereApiError = {
          message: axiosError.message || 'API request failed',
          statusCode: axiosError.response?.status || 500,
          details: axiosError.response?.data,
        };
        throw errorResponse;
      }
      
      throw {
        message: 'Unknown error occurred',
        statusCode: 500,
        details: error,
      } as InfocamereApiError;
    }
  }
}

export const externalApiService = new ExternalApiService();
