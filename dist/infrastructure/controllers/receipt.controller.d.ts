import { GenerateRandomReceiptUseCase } from '../../application/use-cases/generate-random-receipt.use-case';
import { GenerateRandomReceiptImageUseCase } from '../../application/use-cases/generate-random-receipt-image.use-case';
export declare class ReceiptController {
    private readonly generateReceiptUseCase;
    private readonly generateReceiptImageUseCase;
    constructor(generateReceiptUseCase: GenerateRandomReceiptUseCase, generateReceiptImageUseCase: GenerateRandomReceiptImageUseCase);
    getRandomReceipt(res: any): Promise<void>;
    getRandomReceiptImage(res: any): Promise<void>;
}
