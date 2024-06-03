import { describe, test, expect, afterEach, beforeEach } from "@jest/globals";
import { emptyDB, insertDefaultProduct, query_db } from "./utils";
import ProductController from "../src/controllers/productController";
import { LowProductStockError, ProductAlreadyExistsError, ProductNotFoundError } from "../src/errors/productError";

beforeEach(insertDefaultProduct);
afterEach(async () => await emptyDB());

describe("productController", () => {
	describe("registerProducts", () => {
		test("Correctly register new product", async () => {
			const controller = new ProductController();
			const today = new Date().toISOString().split("T")[0];

			const res = controller.registerProducts("model", "Smartphone", 1, "description", 1, today);
			await expect(res).resolves.toBeUndefined();

			const dbRes = query_db("SELECT model FROM products ORDER BY model");
			await expect(dbRes).resolves.toEqual([{ model: "model" }, { model: "prod" }]);
		});

		test("Model already exists", async () => {
			const controller = new ProductController();
			const today = new Date().toISOString().split("T")[0];

			const res = controller.registerProducts("prod", "Smartphone", 1, "description", 1, today);
			await expect(res).rejects.toBeInstanceOf(ProductAlreadyExistsError);

			const dbRes = query_db("SELECT model FROM products ORDER BY model");
			await expect(dbRes).resolves.toEqual([{ model: "prod" }]);
		});

		test("Invalid category", async () => {
			const controller = new ProductController();
			const today = new Date().toISOString().split("T")[0];

			const res = controller.registerProducts("model", "Wrong_Category", 1, "description", 1, today);
			await expect(res).rejects.toBeDefined();

			const dbRes = query_db("SELECT model FROM products ORDER BY model");
			await expect(dbRes).resolves.toEqual([{ model: "prod" }]);
		});

		test("Negative quantity", async () => {
			const controller = new ProductController();
			const today = new Date().toISOString().split("T")[0];

			const res = controller.registerProducts("model", "Smartphone", -1, "description", 1, today);
			await expect(res).rejects.toBeDefined();

			const dbRes = query_db("SELECT model FROM products ORDER BY model");
			await expect(dbRes).resolves.toEqual([{ model: "prod" }]);
		});

		test("Empty description", async () => {
			const controller = new ProductController();
			const today = new Date().toISOString().split("T")[0];

			const res = controller.registerProducts("model", "Smartphone", 1, null, 1, today);
			await expect(res).resolves.toBeUndefined();

			const dbRes = query_db("SELECT model FROM products ORDER BY model");
			await expect(dbRes).resolves.toEqual([{ model: "model" }, { model: "prod" }]);
		});

		test("Negative price", async () => {
			const controller = new ProductController();
			const today = new Date().toISOString().split("T")[0];

			const res = controller.registerProducts("model", "Smartphone", 1, "description", -1, today);
			await expect(res).rejects.toBeDefined();

			const dbRes = query_db("SELECT model FROM products ORDER BY model");
			await expect(dbRes).resolves.toEqual([{ model: "prod" }]);
		});

		test("Arrival date is in the future", async () => {
			const controller = new ProductController();
			const tomorrow = new Date(Date.now() + 60 * 60 * 24 * 1000).toISOString().split("T")[0];

			const res = controller.registerProducts("model", "Smartphone", 1, "description", 1, tomorrow);
			await expect(res).rejects.toBeDefined();

			const dbRes = query_db("SELECT model FROM products ORDER BY model");
			await expect(dbRes).resolves.toEqual([{ model: "prod" }]);
		});

		test("Missing arrival date", async () => {
			const controller = new ProductController();

			const res = controller.registerProducts("model", "Smartphone", 1, "description", 1, null);
			await expect(res).resolves.toBeUndefined();

			const dbRes = query_db("SELECT model FROM products ORDER BY model");
			await expect(dbRes).resolves.toEqual([{ model: "model" }, { model: "prod" }]);
		});
	});

	describe("changeProductQuantity", () => {
		test("Change quantity correctly", async () => {
			const controller = new ProductController();
			const today = new Date().toISOString().split("T")[0];

			const res = controller.changeProductQuantity("prod", 10, today);
			await expect(res).resolves.toBe(20);

			const dbRes = query_db("SELECT quantity FROM products");
			await expect(dbRes).resolves.toEqual([{ quantity: 20 }]);
		});

		test("Change quantity of a non-existing product", async () => {
			const controller = new ProductController();
			const today = new Date().toISOString().split("T")[0];

			const res = controller.changeProductQuantity("invalid_prod", 10, today);
			await expect(res).rejects.toBeDefined();

			const dbRes = query_db("SELECT quantity FROM products");
			await expect(dbRes).resolves.toEqual([{ quantity: 10 }]);
		});

		test("Date is not present", async () => {
			const controller = new ProductController();

			const res = controller.changeProductQuantity("prod", 10, null);
			await expect(res).resolves.toBe(20);

			const dbRes = query_db("SELECT quantity FROM products");
			await expect(dbRes).resolves.toEqual([{ quantity: 20 }]);
		});

		test("Date is in the future", async () => {
			const controller = new ProductController();
			const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split("T")[0];

			const res = controller.changeProductQuantity("prod", 10, tomorrow);
			await expect(res).rejects.toBeDefined();

			const dbRes = query_db("SELECT quantity FROM products");
			await expect(dbRes).resolves.toEqual([{ quantity: 20 }]);
		});
	});

	describe("sellProduct", () => {
		test("Correctly sell a product", async () => {
			const controller = new ProductController();
			const today = new Date().toISOString().split("T")[0];

			const res = controller.sellProduct("prod", 5, today);
			await expect(res).resolves.toBe(5);

			const dbRes = query_db("SELECT quantity FROM products");
			await expect(dbRes).resolves.toEqual([{ quantity: 5 }]);
		});

		test("Sell a non-existing product", async () => {
			const controller = new ProductController();
			const today = new Date().toISOString().split("T")[0];

			const res = controller.sellProduct("invalid_prod", 10, today);
			await expect(res).rejects.toBeInstanceOf(ProductNotFoundError);

			const dbRes = query_db("SELECT quantity FROM products");
			await expect(dbRes).resolves.toEqual([{ quantity: 10 }]);
		});

		test("Sell more than the available quantity", async () => {
			const controller = new ProductController();
			const today = new Date().toISOString().split("T")[0];

			const res = controller.sellProduct("prod", 20, today);
			await expect(res).rejects.toBeInstanceOf(LowProductStockError);

			const dbRes = query_db("SELECT quantity FROM products");
			await expect(dbRes).resolves.toEqual([{ quantity: 10 }]);
		});

		test("Date is not present", async () => {
			const controller = new ProductController();

			const res = controller.sellProduct("prod", 5, null);
			await expect(res).resolves.toBe(5);

			const dbRes = query_db("SELECT quantity FROM products");
			await expect(dbRes).resolves.toEqual([{ quantity: 5 }]);
		});

		test("Date is in the future", async () => {
			const controller = new ProductController();
			const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split("T")[0];

			const res = controller.changeProductQuantity("prod", 10, tomorrow);
			await expect(res).rejects.toBeDefined();

			const dbRes = query_db("SELECT quantity FROM products");
			await expect(dbRes).resolves.toEqual([{ quantity: 10 }]);
		});
	});
});
