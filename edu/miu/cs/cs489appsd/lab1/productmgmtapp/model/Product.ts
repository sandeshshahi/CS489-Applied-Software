export class Product {
  private _productId: bigint;
  private _name: string;
  private _dateSupplied: string;
  private _quantityInStock: number;
  private _unitPrice: number;

  constructor(
    productId: bigint = 0n,
    name: string = "",
    dateSupplied: string = "",
    quantityInStock: number = 0,
    unitPrice: number = 0.0,
  ) {
    this._productId = productId;
    this._name = name;
    this._dateSupplied = dateSupplied;
    this._quantityInStock = quantityInStock;
    this._unitPrice = unitPrice;
  }

  // Getters and setters
  get productId(): bigint {
    return this._productId;
  }

  set productId(id: bigint) {
    this._productId = id;
  }

  get name(): string {
    return this._name;
  }

  set name(name: string) {
    this._name = name;
  }

  get dateSupplied(): string {
    return this._dateSupplied;
  }

  set dateSupplied(date: string) {
    this._dateSupplied = date;
  }

  get quantityInStock(): number {
    return this._quantityInStock;
  }

  set quantityInStock(stock: number) {
    this._quantityInStock = stock;
  }

  get unitPrice(): number {
    return this._unitPrice;
  }

  set unitPrice(value: number) {
    this._unitPrice = value;
  }
}
