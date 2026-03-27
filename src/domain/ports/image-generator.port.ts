import { Receipt } from '../models/receipt.model';

export const ImageGeneratorPort = Symbol('ImageGeneratorPort');

export interface ImageGeneratorPort {
  generateReceiptImage(receipt: Receipt): Promise<Buffer>;
}
