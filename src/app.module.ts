import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ReceiptController } from './infrastructure/controllers/receipt.controller';
import { GenerateRandomReceiptUseCase } from './application/use-cases/generate-random-receipt.use-case';
import { GenerateRandomReceiptImageUseCase } from './application/use-cases/generate-random-receipt-image.use-case';
import { PdfGeneratorService } from './infrastructure/services/pdf-generator.service';
import { ImageGeneratorService } from './infrastructure/services/image-generator.service';
import { PdfGeneratorPort } from './domain/ports/pdf-generator.port';
import { ImageGeneratorPort } from './domain/ports/image-generator.port';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
  ],
  controllers: [ReceiptController],
  providers: [
    GenerateRandomReceiptUseCase,
    GenerateRandomReceiptImageUseCase,
    {
      provide: PdfGeneratorPort,
      useClass: PdfGeneratorService,
    },
    {
      provide: ImageGeneratorPort,
      useClass: ImageGeneratorService,
    },
  ],
})
export class AppModule {}
