import { Receipt } from '../models/receipt.model';
export declare const ImageGeneratorPort: unique symbol;
export interface ImageGeneratorPort {
    generateReceiptImage(receipt: Receipt): Promise<Buffer>;
}
