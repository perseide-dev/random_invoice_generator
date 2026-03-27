import { Controller, Get, Res, UseGuards } from '@nestjs/common';
import { Response } from 'express';
import { GenerateRandomReceiptUseCase } from '../../application/use-cases/generate-random-receipt.use-case';
import { GenerateRandomReceiptImageUseCase } from '../../application/use-cases/generate-random-receipt-image.use-case';
import { ApiKeyGuard } from '../guards/api-key.guard';

@Controller('receipts')
export class ReceiptController {
  constructor(
    private readonly generateReceiptUseCase: GenerateRandomReceiptUseCase,
    private readonly generateReceiptImageUseCase: GenerateRandomReceiptImageUseCase,
  ) {}

  @Get('random')
  @UseGuards(ApiKeyGuard)
  async getRandomReceipt(@Res() res: any) {
    try {
      const pdfBuffer = await this.generateReceiptUseCase.execute();
      
      res.set({
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'attachment; filename="receipt.pdf"',
        'Content-Length': pdfBuffer.length,
      });

      res.end(pdfBuffer);
    } catch (error) {
      res.status(500).json({ message: 'Error generating receipt', error: error.message });
    }
  }

  @Get('random/image')
  @UseGuards(ApiKeyGuard)
  async getRandomReceiptImage(@Res() res: any) {
    try {
      const jpgBuffer = await this.generateReceiptImageUseCase.execute();
      
      res.set({
        'Content-Type': 'image/jpeg',
        'Content-Disposition': 'attachment; filename="receipt.jpg"',
        'Content-Length': jpgBuffer.length,
      });

      res.end(jpgBuffer);
    } catch (error) {
      res.status(500).json({ message: 'Error generating receipt image', error: error.message });
    }
  }
}
