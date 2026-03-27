import { Receipt } from '../models/receipt.model';
export declare const PdfGeneratorPort: unique symbol;
export interface PdfGeneratorPort {
    generateReceiptPdf(receipt: Receipt): Promise<Buffer>;
}
