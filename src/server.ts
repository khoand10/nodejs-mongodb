import { App } from './app';
import { config } from './config/env.config';
import { Database } from './config/database.config';

class Server {
  private app: App;
  private database: Database;

  constructor() {
    this.app = new App();
    this.database = Database.getInstance();
  }

  public async start(): Promise<void> {
    try {
      // Connect to database
      await this.database.connect();

      // Start server
      const server = this.app.getApp().listen(config.port, () => {
        console.log(`Port: ${config.port.toString()}`);
      });

      // Graceful shutdown
      const gracefulShutdown = async (signal: string) => {
        console.log(`\n${signal} received. Starting graceful shutdown...`);

        server.close(async () => {
          console.log('HTTP server closed');

          await this.database.disconnect();

          console.log('Graceful shutdown completed');
          process.exit(0);
        });

        // Force shutdown after 10 seconds
        setTimeout(() => {
          console.error('Forced shutdown after timeout');
          process.exit(1);
        }, 10000);
      };

      process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
      process.on('SIGINT', () => gracefulShutdown('SIGINT'));

      // Handle uncaught exceptions
      process.on('uncaughtException', (error: Error) => {
        console.error('Uncaught Exception:', error);
        process.exit(1);
      });

      // Handle unhandled promise rejections
      process.on('unhandledRejection', (reason: any) => {
        console.error('Unhandled Rejection:', reason);
        process.exit(1);
      });
    } catch (error) {
      console.error('Failed to start server:', error);
      process.exit(1);
    }
  }
}

// Start the server
const server = new Server();
server.start();
