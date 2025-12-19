"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderProcessor = void 0;
class OrderProcessor {
    constructor(provider) {
        this.priceProvider = provider;
    }
    async processOrder(items) {
        let total = 0;
        const errors = [];
        let count = 0;
        for (const item of items) {
            if (item.quantity <= 0) {
                errors.push(`Item ${item.menuId} has invalid quantity`);
                continue;
            }
            const price = await this.priceProvider.getPrice(item.menuId);
            if (price === null) {
                errors.push(`Item ${item.menuId} not found in menu`);
            }
            else {
                total += price * item.quantity;
                count++;
            }
        }
        return {
            totalPrice: total,
            itemsProcessed: count,
            errors,
        };
    }
}
exports.OrderProcessor = OrderProcessor;
