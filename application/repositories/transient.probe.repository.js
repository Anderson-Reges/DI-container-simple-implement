import { randomUUID } from 'crypto';

export class TransientProbe {
  constructor() {
    this.id = randomUUID();
    this.createdAt = Date.now();
  }
}