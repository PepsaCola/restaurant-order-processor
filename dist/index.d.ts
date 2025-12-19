export interface IOrderItem {
    menuId: string;
    quantity: number;
}
export interface IPriceProvider {
    getPrice(menuId: string): Promise<number | null>;
}
export interface IOrderResult {
    totalPrice: number;
    itemsProcessed: number;
    errors: string[];
}
export declare class OrderProcessor {
    private priceProvider;
    constructor(provider: IPriceProvider);
    processOrder(items: IOrderItem[]): Promise<IOrderResult>;
}
