import {
	ProdDAO_registerProduct_MockGenerator,
	ProdDAO_changeProductQuantity_MockGenerator
} from "../test_unit_utils/mock_classes";
import { describe, test, expect, jest, afterEach } from "@jest/globals";
import ProductController from "../../src/controllers/productController";
import ProductDAO from "../../src/dao/productDAO";
import { ProductAlreadyExistsError } from "../../src/errors/productError";
import { Category } from "../../src/components/product";

test("", () => {
	expect(1).toEqual(1);
});

jest.mock("../../src/db/db.ts");
jest.mock("../../src/DAO/productDAO");

afterEach(() => {
	jest.clearAllMocks();
});

describe("productController", () => {
	describe("registerProducts", () => {
		test("Correctly register new product", async () => {
			const controller = new ProductController();
			const registerMock = new ProdDAO_registerProduct_MockGenerator().mockAll(true, null).getMock();
			const today = new Date().toISOString().split("T")[0];

			const res = controller.registerProducts("model", "Smartphone", 1, "description", 1, today);
			await expect(res).resolves.toBeUndefined();

			expect(registerMock).toHaveBeenCalledTimes(1);
		});

		test("Model already exists", async () => {
			const controller = new ProductController();
			const registerMock = new ProdDAO_registerProduct_MockGenerator()
				.mockAll(false, new ProductAlreadyExistsError())
				.getMock();
			const today = new Date().toISOString().split("T")[0];

			const res = controller.registerProducts("model", "Smartphone", 1, "description", 1, today);
			await expect(res).rejects.toBeInstanceOf(ProductAlreadyExistsError);

			expect(registerMock).toHaveBeenCalledTimes(1);
		});

		test("Invalid category", async () => {
			const controller = new ProductController();
			const registerMock = new ProdDAO_registerProduct_MockGenerator().mockAll(true, null).getMock();
			const today = new Date().toISOString().split("T")[0];

			const res = controller.registerProducts("model", "Wrong_Category", 1, "description", 1, today);
			await expect(res).rejects.toBeDefined();

			expect(registerMock).toHaveBeenCalledTimes(0);
		});

		test("Negative quantity", async () => {
			const controller = new ProductController();
			const registerMock = new ProdDAO_registerProduct_MockGenerator().mockAll(true, null).getMock();
			const today = new Date().toISOString().split("T")[0];

			const res = controller.registerProducts("model", "Smartphone", -1, "description", 1, today);
			await expect(res).rejects.toBeDefined();

			expect(registerMock).toHaveBeenCalledTimes(0);
		});

		test("Empty description", async () => {
			const controller = new ProductController();
			const registerMock = new ProdDAO_registerProduct_MockGenerator().mockAll(true, null).getMock();
			const today = new Date().toISOString().split("T")[0];

			const res = controller.registerProducts("model", "Smartphone", 1, null, 1, today);
			await expect(res).resolves.toBeUndefined();

			expect(registerMock).toHaveBeenCalledTimes(1);
		});

		test("Negative price", async () => {
			const controller = new ProductController();
			const registerMock = new ProdDAO_registerProduct_MockGenerator().mockAll(true, null).getMock();
			const today = new Date().toISOString().split("T")[0];

			const res = controller.registerProducts("model", "Smartphone", 1, "description", -1, today);
			await expect(res).rejects.toBeDefined();

			expect(registerMock).toHaveBeenCalledTimes(0);
		});

		test("Arrival date is in the future", async () => {
			const controller = new ProductController();
			const registerMock = new ProdDAO_registerProduct_MockGenerator().mockAll(true, null).getMock();
			const tomorrow = new Date(Date.now() + 60 * 60 * 24 * 1000).toISOString().split("T")[0];

			const res = controller.registerProducts("model", "Smartphone", 1, "description", 1, tomorrow);
			await expect(res).rejects.toBeDefined();

			expect(registerMock).toHaveBeenCalledTimes(0);
		});

		test("Missing arrival date", async () => {
			const controller = new ProductController();
			const registerMock = new ProdDAO_registerProduct_MockGenerator().mockAll(true, null).getMock();

			const res = controller.registerProducts("model", "Smartphone", 1, "description", 1, null);
			await expect(res).resolves.toBeUndefined();

			expect(registerMock).toHaveBeenCalledTimes(1);
		});
	});

	describe("changeProductQuantity", () => {
		test("Change quantity correctly", async () => {
			const controller = new ProductController();
			const mock = new ProdDAO_changeProductQuantity_MockGenerator().mockAll(true, null).getMock();
			const today = new Date().toISOString().split("T")[0];

			// assuming the current product quantity is 5
			const res = controller.changeProductQuantity("model", 10, today);
			await expect(res).resolves.toBe(15);

			expect(mock).toHaveBeenCalledTimes(1);
		});

		test("Change quantity of a non-existing product", async () => {
			const controller = new ProductController();
			const mock = new ProdDAO_changeProductQuantity_MockGenerator().mockAll(false, Error()).getMock();
			const today = new Date().toISOString().split("T")[0];

			const res = controller.changeProductQuantity("model", 10, today);
			await expect(res).rejects.toBeDefined();

			expect(mock).toHaveBeenCalledTimes(1);
		});

		test("Date is not present", async () => {
			const controller = new ProductController();
			const mock = new ProdDAO_changeProductQuantity_MockGenerator().mockAll(true, null).getMock();

			const res = controller.changeProductQuantity("model", 10, null);
			await expect(res).rejects.toBeDefined();

			expect(mock).toHaveBeenCalledTimes(1);
		});

		test("Date is in the wrong format", async () => {
			const controller = new ProductController();
			const mock = new ProdDAO_changeProductQuantity_MockGenerator().mockAll(true, null).getMock();

			const res = controller.changeProductQuantity("model", 10, "01-01-2024");
			await expect(res).rejects.toBeDefined();

			expect(mock).toHaveBeenCalledTimes(0);
		});

		test("Date is in the future", async () => {
			const controller = new ProductController();
			const mock = new ProdDAO_changeProductQuantity_MockGenerator().mockAll(true, null).getMock();
			const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split("T")[0];

			const res = controller.changeProductQuantity("model", 10, tomorrow);
			await expect(res).rejects.toBeDefined();

			expect(mock).toHaveBeenCalledTimes(0);
		});
	});
});
