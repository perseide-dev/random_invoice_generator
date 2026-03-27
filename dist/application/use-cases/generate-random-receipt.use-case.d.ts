import { PdfGeneratorPort } from '../../domain/ports/pdf-generator.port';
export declare class GenerateRandomReceiptUseCase {
    private readonly pdfGeneratorPort;
    constructor(pdfGeneratorPort: PdfGeneratorPort);
    execute(): Promise<Buffer>;
    private generateRandomReceipt;
}
