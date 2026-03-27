import { PdfGeneratorPort } from '../../domain/ports/pdf-generator.port';
import { Receipt } from '../../domain/models/receipt.model';
export declare class PdfGeneratorService implements PdfGeneratorPort {
    generateReceiptPdf(receipt: Receipt): Promise<Buffer>;
}
