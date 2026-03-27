import { Injectable, CanActivate, ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { Observable } from 'rxjs';

@Injectable()
export class ApiKeyGuard implements CanActivate {
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    const request = context.switchToHttp().getRequest();
    const apiKey = request.headers['x-api-key'];

    // In a real application, this should be an environment variable.
    // For this test task, we use a simple hardcoded or env-based key.
    const validApiKey = process.env.API_KEY || 'test-n8n-secret-key';

    if (!apiKey) {
      throw new UnauthorizedException('API key is missing.');
    }

    if (apiKey !== validApiKey) {
      throw new UnauthorizedException('Invalid API key.');
    }

    return true;
  }
}
