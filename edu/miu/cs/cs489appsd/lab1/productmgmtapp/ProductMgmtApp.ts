import { Product } from "./model/Product";

class ProductMgmtApp {
  public static main(): void {
    const products: Product[] = [
      new Product(31288741190182539912n, "Banana", "2026-01-24", 124, 0.55),
      new Product(29274582650152771644n, "Apple", "2025-12-09", 18, 1.09),
      new Product(91899274600128155167n, "Carrot", "2026-03-31", 89, 2.99),
      new Product(31288741190182539913n, "Banana", "2026-02-13", 240, 0.65),
    ];

    ProductMgmtApp.printProducts(products);
  }

  public static printProducts(products: Product[]): void {
    const sortedProducts = products.sort((a, b) => {
      const nameComparison = a.name.localeCompare(b.name);
      if (nameComparison !== 0) {
        return nameComparison;
      }

      return b.unitPrice - a.unitPrice;
    });

    console.log("Printed in JSON Format");

    const jsonOutput = JSON.stringify(
      sortedProducts.map((p) => ({
        productId: p.productId.toString(),
        name: p.name,
        dateSupplied: p.dateSupplied,
        quantityInStock: p.quantityInStock,
        unitPrice: p.unitPrice,
      })),
      null,
      2,
    );

    console.log(jsonOutput);
    console.log("-------------------------------------------");

    console.log("Printed in XML Format");
    console.log('<?xml version="1.0"?>');
    console.log("<products>");
    sortedProducts.forEach((p) => {
      console.log(`  <product>`);
      console.log(`    <productId>${p.productId}</productId>`);
      console.log(`    <name>${p.name}</name>`);
      console.log(`    <dateSupplied>${p.dateSupplied}</dateSupplied>`);
      console.log(
        `    <quantityInStock>${p.quantityInStock}</quantityInStock>`,
      );
      console.log(`    <unitPrice>${p.unitPrice.toFixed(2)}</unitPrice>`);
      console.log(`  </product>`);
    });
    console.log("</products>");
    console.log("--------------------------------------------------");

    console.log("Printed in CSV Format");
    console.log("productId,name,dateSupplied,quantityInStock,unitPrice");
    sortedProducts.forEach((p) => {
      console.log(
        `${p.productId},${p.name},${p.dateSupplied},${p.quantityInStock},${p.unitPrice.toFixed(2)}`,
      );
    });
  }
}

ProductMgmtApp.main();
