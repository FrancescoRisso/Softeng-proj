import { describe, test, expect, jest, afterEach } from "@jest/globals";
import ProductDAO from "../src/dao/productDAO";
import { Product, Category } from "../src/components/product";
import db from "../src/db/db";
import { LowProductStockError, ProductAlreadyExistsError, ProductNotFoundError } from "../src/errors/productError";
import { getRandomProductObj, productObjToClass } from "../test_unit/test_unit_utils/product_utils";
import { query_db } from "./utils";

test("", () => {
	expect(1).toEqual(1);
});

afterEach(async () => {
	await db.run("DELETE FROM productreview");
	await db.run("DELETE FROM productincart");
	await db.run("DELETE FROM cart");
	await db.run("DELETE FROM products");
	await db.run("DELETE FROM users");
});

describe("ProductDAO", () => {
	describe("registerProduct", () => {
		test("Successfully register new product", async () => {
			const prod = new Product(1, "prod", Category.APPLIANCE, null, null, 1);
			const dao = new ProductDAO();

			const res = dao.registerProduct(prod);
			await expect(res).resolves.toBeUndefined();

			const dbRes = query_db("SELECT model FROM products");
			await expect(dbRes).resolves.toEqual([{ model: "prod" }]);
		});

		test("Successfully register 2 products", async () => {
			const prod1 = new Product(1, "prod1", Category.APPLIANCE, null, null, 1);
			const prod2 = new Product(1, "prod2", Category.APPLIANCE, null, null, 1);
			const dao = new ProductDAO();

			const res1 = dao.registerProduct(prod1);
			const res2 = dao.registerProduct(prod2);

			await expect(res1).resolves.toBeUndefined();
			await expect(res2).resolves.toBeUndefined();

			const dbRes = query_db("SELECT model FROM products");
			await expect(dbRes).resolves.toEqual([{ model: "prod1" }, { model: "prod2" }]);
		});

		test("Register twice the same product", async () => {
			const prod1 = new Product(1, "prod1", Category.APPLIANCE, null, null, 1);
			const prod2 = new Product(1, "prod1", Category.APPLIANCE, null, null, 1);
			const dao = new ProductDAO();

			const res1 = dao.registerProduct(prod1);
			const res2 = dao.registerProduct(prod2);

			await expect(res1).resolves.toBeUndefined();
			await expect(res2).rejects.toBeInstanceOf(ProductAlreadyExistsError);

			const dbRes = query_db("SELECT model FROM products");
			await expect(dbRes).resolves.toEqual([{ model: "prod1" }]);
		});
	});
});
