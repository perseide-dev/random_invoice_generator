import { ImageGeneratorPort } from '../../domain/ports/image-generator.port';
import { Receipt } from '../../domain/models/receipt.model';
export declare class ImageGeneratorService implements ImageGeneratorPort {
    generateReceiptImage(receipt: Receipt): Promise<Buffer>;
}
