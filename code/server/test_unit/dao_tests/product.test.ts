import { describe, test, expect, jest } from "@jest/globals";
import ProductDAO from "../../src/dao/productDAO";
import { Product, Category } from "../../src/components/product";
import db from "../../src/db/db";
import { Database, Statement } from "sqlite3";
import { ProductAlreadyExistsError } from "../../src/errors/productError";

test("", () => {
	expect(1).toEqual(1);
});

jest.mock("../../src/db/db.ts");

class mockGenerator<implType extends (...p: any[]) => any> {
	mockItem;
	impl: implType;

	constructor(object: any, funcName: string, impl: implType) {
		this.impl = impl;
		this.mockItem = jest.spyOn(object, funcName);
	}

	mockAll(...params: Parameters<implType>) {
		this.mockItem.mockImplementation(this.impl(...params));
		return this;
	}

	mockSequence(paramsArray: Parameters<implType>[]) {
		paramsArray.forEach((params) => this.mockItem.mockImplementationOnce(this.impl(...params)));
		return this;
	}

	getMock() {
		return this.mockItem;
	}
}

class DBmockGenerator extends mockGenerator<(mockErr: Error | null, mockRes: any) => Function> {
	constructor(object: any, funcName: string) {
		super(
			object,
			funcName,
			(mockErr, mockRes) =>
				(query: string, params: any[], callback: (err: Error | null, res: any) => void): Database => {
					callback(mockErr, mockRes);
					return {} as Database;
				}
		);
	}
}

describe("ProductDAO", () => {
	describe("registerProduct", () => {
		test("Successfully register new product", async () => {
			const prod = new Product(1, "prod", Category.APPLIANCE, null, null, 1);
			const dao = new ProductDAO();

			const dbGetMock = new DBmockGenerator(db, "get").mockAll(null, null).getMock();
			const dbRunMock = new DBmockGenerator(db, "run").mockAll(null, null).getMock();

			const res = dao.registerProduct(prod);
			await expect(res).resolves.toBeUndefined();
			expect(dbGetMock).toHaveBeenCalledTimes(1);

			dbGetMock.mockClear();
			dbRunMock.mockClear();
		});

		test("Successfully register 2 products", async () => {
			const prod1 = new Product(1, "prod1", Category.APPLIANCE, null, null, 1);
			const prod2 = new Product(1, "prod2", Category.APPLIANCE, null, null, 1);
			const dao = new ProductDAO();

			const dbGetMock = new DBmockGenerator(db, "get").mockAll(null, null).getMock();
			const dbRunMock = new DBmockGenerator(db, "run").mockAll(null, null).getMock();

			const res1 = dao.registerProduct(prod1);
			const res2 = dao.registerProduct(prod2);

			await expect(res1).resolves.toBeUndefined();
			await expect(res2).resolves.toBeUndefined();
			expect(dbGetMock).toHaveBeenCalledTimes(2);
			expect(dbRunMock).toHaveBeenCalledTimes(2);

			dbGetMock.mockClear();
			dbRunMock.mockClear();
		});

		test("Register twice the same product", async () => {
			const prod1 = new Product(1, "prod1", Category.APPLIANCE, null, null, 1);
			const prod2 = new Product(1, "prod1", Category.APPLIANCE, null, null, 1);
			const dao = new ProductDAO();

			const dbGetMock = new DBmockGenerator(db, "get")
				.mockSequence([
					[null, null],
					[null, JSON.stringify({ model: "prod1" })]
				])
				.getMock();
			const dbRunMock = new DBmockGenerator(db, "run").mockAll(null, null).getMock();

			const res1 = dao.registerProduct(prod1);
			const res2 = dao.registerProduct(prod2);

			await expect(res1).resolves.toBeUndefined();
			await expect(res2).rejects.toBeInstanceOf(ProductAlreadyExistsError);
			expect(dbGetMock).toHaveBeenCalledTimes(2);
			expect(dbRunMock).toHaveBeenCalledTimes(1);

			dbGetMock.mockClear();
			dbRunMock.mockClear();
		});
	});

	describe("changeProductQuantity", () => {
		test("Change quantity of existing product", async () => {
			const dao = new ProductDAO();
			const dbRunMock = new DBmockGenerator(db, "run").mockAll(null, null).getMock();

			const res = dao.changeProductQuantity("model", 10);
			await expect(res).resolves.toBeUndefined();
			expect(dbRunMock).toHaveBeenCalledTimes(1);

			dbRunMock.mockClear();
		});

		test("Change quantity of non existing product", async () => {
			const dao = new ProductDAO();
			const dbRunMock = new DBmockGenerator(db, "run").mockAll(Error(), null).getMock();

			const res = dao.changeProductQuantity("model", 10);
			await expect(res).rejects.toBeDefined();
			expect(dbRunMock).toHaveBeenCalledTimes(1);

			dbRunMock.mockClear();
		});

		test("Change quantity to a negative value", async () => {
			const dao = new ProductDAO();
			const dbRunMock = new DBmockGenerator(db, "run").mockAll(null, null).getMock();

			const res = dao.changeProductQuantity("model", -10);
			await expect(res).rejects.toBeDefined();
			expect(dbRunMock).toHaveBeenCalledTimes(1);

			dbRunMock.mockClear();
		});
	});
});
