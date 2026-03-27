"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GenerateRandomReceiptImageUseCase = void 0;
const common_1 = require("@nestjs/common");
const receipt_model_1 = require("../../domain/models/receipt.model");
const image_generator_port_1 = require("../../domain/ports/image-generator.port");
const crypto = __importStar(require("crypto"));
let GenerateRandomReceiptImageUseCase = class GenerateRandomReceiptImageUseCase {
    imageGeneratorPort;
    constructor(imageGeneratorPort) {
        this.imageGeneratorPort = imageGeneratorPort;
    }
    async execute() {
        const receipt = this.generateRandomReceipt();
        return this.imageGeneratorPort.generateReceiptImage(receipt);
    }
    generateRandomReceipt() {
        const receiptNumber = `REC-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;
        const date = new Date();
        const numItems = Math.floor(Math.random() * 5) + 1;
        const items = [];
        const possibleDescriptions = [
            'Wireless Mouse', 'Mechanical Keyboard', 'Monitor 24"', 'HDMI Cable 2m',
            'USB-C Hub', 'Webcam 1080p', 'Ergonomic Chair', 'Desk Lamp', 'Notebook',
            'Pens (Pack of 10)'
        ];
        for (let i = 0; i < numItems; i++) {
            const description = possibleDescriptions[Math.floor(Math.random() * possibleDescriptions.length)];
            const quantity = Math.floor(Math.random() * 3) + 1;
            const unitPrice = Math.floor(Math.random() * 100) + 10;
            items.push(new receipt_model_1.ReceiptItem(description, quantity, unitPrice));
        }
        return new receipt_model_1.Receipt(receiptNumber, date, items);
    }
};
exports.GenerateRandomReceiptImageUseCase = GenerateRandomReceiptImageUseCase;
exports.GenerateRandomReceiptImageUseCase = GenerateRandomReceiptImageUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(image_generator_port_1.ImageGeneratorPort)),
    __metadata("design:paramtypes", [Object])
], GenerateRandomReceiptImageUseCase);
//# sourceMappingURL=generate-random-receipt-image.use-case.js.map