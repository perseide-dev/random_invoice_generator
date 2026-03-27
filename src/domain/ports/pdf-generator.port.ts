import { Receipt } from '../models/receipt.model';

export const PdfGeneratorPort = Symbol('PdfGeneratorPort');

export interface PdfGeneratorPort {
  generateReceiptPdf(receipt: Receipt): Promise<Buffer>;
}
