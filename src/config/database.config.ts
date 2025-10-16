import mongoose from 'mongoose';
import { config } from './env.config';

export class Database {
  private static instance: Database;
  private isConnected: boolean = false;

  private constructor() {
    this.setupEventListeners();
  }

  public static getInstance(): Database {
    if (!Database.instance) {
      Database.instance = new Database();
    }
    return Database.instance;
  }

  private setupEventListeners(): void {
    // Connection successful
    mongoose.connection.on('connected', () => {
      this.isConnected = true;
      console.log('MongoDB connection established');
    });

    // Connection error
    mongoose.connection.on('error', (error) => {
      console.error('MongoDB connection error:', error);
      this.isConnected = false;
    });

    // Connection disconnected
    mongoose.connection.on('disconnected', () => {
      console.warn('MongoDB disconnected');
      this.isConnected = false;
    });

    // Connection reconnected
    mongoose.connection.on('reconnected', () => {
      console.log('MongoDB reconnected');
      this.isConnected = true;
    });

    // If the Node process ends, close the MongoDB connection
    process.on('SIGINT', async () => {
      await this.disconnect();
      process.exit(0);
    });
  }

  public async connect(): Promise<void> {
    try {
      if (this.isConnected) {
        console.log('MongoDB is already connected');
        return;
      }

      const uri = config.mongodb.uri;

      // Connect with options
      await mongoose.connect(uri, config.mongodb.options);

      console.log('MongoDB connected successfully to database');
      console.log(`Database URI: ${this.maskUri(uri)}`);
    } catch (error) {
      console.error('Failed to connect to MongoDB:', error);
      throw error;
    }
  }

  public async disconnect(): Promise<void> {
    try {
      if (!this.isConnected) {
        console.log('MongoDB is already disconnected');
        return;
      }

      await mongoose.disconnect();
      this.isConnected = false;
      console.log('MongoDB disconnected successfully');
    } catch (error) {
      console.error('Failed to disconnect from MongoDB:', error);
      throw error;
    }
  }

  public getConnectionStatus(): boolean {
    return this.isConnected;
  }

  public getConnection(): typeof mongoose {
    return mongoose;
  }

  private maskUri(uri: string): string {
    // Mask password in URI for security
    return uri.replace(/\/\/([^:]+):([^@]+)@/, '//$1:****@');
  }
}
