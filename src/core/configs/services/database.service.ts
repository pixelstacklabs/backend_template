import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { Connection } from 'mongoose';
import { InjectConnection } from '@nestjs/mongoose';

@Injectable()
export class DataBaseService implements OnModuleInit {
  private readonly logger = new Logger('MongoDB');

  constructor(@InjectConnection() private readonly connection: Connection) { }

  onModuleInit() {

    // Check current connection state immediately
    if (this.connection.readyState === 1) { // 1 means connected
      this.logger.log('Database already connected');
    }

    // Still set up listeners for future events
    this.connection.on('connected', () => {
      this.logger.log('Database connected successfully');
    });

    this.connection.on('error', (error) => {
      this.logger.error('Database connection error', error);
    });

    this.connection.on('disconnected', () => {
      this.logger.warn('Database disconnected');
    });
  }
}