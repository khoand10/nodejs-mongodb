export interface InfocamereApiRequest {
  nRea: string;
  cciaa: string;
  documento: string;
}

export interface InfocamereApiResponse {
  data: string;
  contentType: string;
  statusCode: number;
}

export interface InfocamereApiError {
  message: string;
  statusCode: number;
  details?: unknown;
}

export interface ExternalApiConfig {
  baseUrl: string;
  username: string;
  password: string;
}
