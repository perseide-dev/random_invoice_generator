"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const receipt_controller_1 = require("./infrastructure/controllers/receipt.controller");
const generate_random_receipt_use_case_1 = require("./application/use-cases/generate-random-receipt.use-case");
const generate_random_receipt_image_use_case_1 = require("./application/use-cases/generate-random-receipt-image.use-case");
const pdf_generator_service_1 = require("./infrastructure/services/pdf-generator.service");
const image_generator_service_1 = require("./infrastructure/services/image-generator.service");
const pdf_generator_port_1 = require("./domain/ports/pdf-generator.port");
const image_generator_port_1 = require("./domain/ports/image-generator.port");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
            }),
        ],
        controllers: [receipt_controller_1.ReceiptController],
        providers: [
            generate_random_receipt_use_case_1.GenerateRandomReceiptUseCase,
            generate_random_receipt_image_use_case_1.GenerateRandomReceiptImageUseCase,
            {
                provide: pdf_generator_port_1.PdfGeneratorPort,
                useClass: pdf_generator_service_1.PdfGeneratorService,
            },
            {
                provide: image_generator_port_1.ImageGeneratorPort,
                useClass: image_generator_service_1.ImageGeneratorService,
            },
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map