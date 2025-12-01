import { Injectable } from '@nestjs/common';

@Injectable()
export class ReferenceService {
  getHello(): string {
    return 'Hello World!';
  }
}
