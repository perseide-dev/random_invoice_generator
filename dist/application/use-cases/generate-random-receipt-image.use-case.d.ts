import { ImageGeneratorPort } from '../../domain/ports/image-generator.port';
export declare class GenerateRandomReceiptImageUseCase {
    private readonly imageGeneratorPort;
    constructor(imageGeneratorPort: ImageGeneratorPort);
    execute(): Promise<Buffer>;
    private generateRandomReceipt;
}
