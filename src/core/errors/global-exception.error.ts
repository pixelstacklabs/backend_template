import { ExceptionFilter, Catch, ArgumentsHost, HttpException, HttpStatus } from '@nestjs/common';
import { Request, Response } from 'express';

@Catch(HttpException)
export class GlobalExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    const status =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    const exceptionResponse =
      exception instanceof HttpException
        ? exception.getResponse()
        : null;

    let message =
      exception instanceof HttpException
        ? exception.message
        : 'Internal Server Error';

    if (
      exceptionResponse &&
      typeof exceptionResponse === 'object' &&
      Array.isArray((exceptionResponse as any).message)
    ) {
      const messages: string[] = (exceptionResponse as any).message;

      const forbiddenFields = messages
        .filter(m => m.includes('should not exist'))
        .map(m => m.match(/property (\w+) should not exist/)?.[1])
        .filter(Boolean); // remove undefined

      const otherMessages = messages.filter(m => !m.includes('should not exist'));

      if (forbiddenFields.length > 0) {
        otherMessages.push(
          `The following fields are not allowed: ${forbiddenFields.join(', ')}`
        );
      }

      message = otherMessages.join(', ');
    } else if (
      exceptionResponse &&
      typeof exceptionResponse === 'object' &&
      typeof (exceptionResponse as any).message === 'string'
    ) {
      message = (exceptionResponse as any).message;
    }

    const errorResponse =
      typeof exceptionResponse === 'object' && exceptionResponse !== null
        ? {
          ...exceptionResponse,
          message, // override message with processed one
        }
        : {
          status: 'Failed',
          message,
        };

    return response.status(status).json({
      ...errorResponse,
      path: request.url,
      timestamp: new Date().toISOString(),
      stack: exception instanceof Error ? exception.stack : '',
    });
  }
}

