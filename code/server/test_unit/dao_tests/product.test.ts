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

const dbGet_mockGenerator = (mockErr: Error | null, mockRes: any) => {
	return jest
		.spyOn(db, "get")
		.mockImplementation(
			(query: string, params: any[], callback: (err: Error | null, res: any) => void): Database => {
				callback(mockErr, mockRes);
				return {} as Database;
			}
		);
};

const dbRun_mockGenerator = (mockErr: Error | null, mockRes: any) => {
	return jest
		.spyOn(db, "run")
		.mockImplementation(
			(query: string, params: any[], callback: (err: Error | null, res: any) => void): Database => {
				callback(mockErr, mockRes);
				return {} as Database;
			}
		);
};

const dbGet_mockGenerator_multiple = (params: [Error | null, any][]) => {
	const mock = jest.spyOn(db, "get");

	params.forEach(([mockErr, mockRes]) => {
		mock.mockImplementationOnce(
			(query: string, params: any[], callback: (err: Error | null, res: any) => void): Database => {
				callback(mockErr, mockRes);
				return {} as Database;
			}
		);
	});

	return mock;
};

const dbRun_mockGenerator_multiple = (params: [Error | null, any][]) => {
	const mock = jest.spyOn(db, "run");

	params.forEach(([mockErr, mockRes]) => {
		mock.mockImplementationOnce(
			(query: string, params: any[], callback: (err: Error | null, res: any) => void): Database => {
				callback(mockErr, mockRes);
				return {} as Database;
			}
		);
	});

	return mock;
};

class counter {
	val: number;
	sum = (newVal: number): number => (this.val += newVal);
}

describe("ProductDAO", () => {
	describe("registerProduct", () => {
		test("Successfully register new product", async () => {
			const prod = new Product(1, "prod", Category.APPLIANCE, null, null, 1);
			const dao = new ProductDAO();

			const dbGetMock = dbGet_mockGenerator(null, null);
			const dbRunMock = dbRun_mockGenerator(null, null);

			const res = dao.registerProduct(prod);
			expect(res).resolves.toBeUndefined();
			expect(dbGetMock).toHaveBeenCalledTimes(1);

			dbGetMock.mockClear();
			dbRunMock.mockClear();
		});

		test("Successfully register 2 products", async () => {
			const prod1 = new Product(1, "prod1", Category.APPLIANCE, null, null, 1);
			const prod2 = new Product(1, "prod2", Category.APPLIANCE, null, null, 1);
			const dao = new ProductDAO();

			const dbGetMock = dbGet_mockGenerator(null, null);
			const dbRunMock = dbRun_mockGenerator(null, null);

			const res1 = dao.registerProduct(prod1);
			const res2 = dao.registerProduct(prod2);

			expect(res1).resolves.toBeUndefined();
			expect(res2).resolves.toBeUndefined();
			expect(dbGetMock).toHaveBeenCalledTimes(2);
			expect(dbRunMock).toHaveBeenCalledTimes(2);

			dbGetMock.mockClear();
			dbRunMock.mockClear();
		});

		test("Register twice the same product", async () => {
			const prod1 = new Product(1, "prod1", Category.APPLIANCE, null, null, 1);
			const prod2 = new Product(1, "prod1", Category.APPLIANCE, null, null, 1);
			const dao = new ProductDAO();

			const dbGetMock = dbGet_mockGenerator_multiple([
				[null, null],
				[null, JSON.stringify({ model: "prod1" })]
			]);
			const dbRunMock = dbRun_mockGenerator(null, null);

			const res1 = dao.registerProduct(prod1);
			const res2 = dao.registerProduct(prod2);

			expect(res1).resolves.toBeUndefined();
			expect(res2).rejects.toBeInstanceOf(ProductAlreadyExistsError);
			expect(dbGetMock).toHaveBeenCalledTimes(2);
			expect(dbRunMock).toHaveBeenCalledTimes(1);

			dbGetMock.mockClear();
			dbRunMock.mockClear();
		});
	});
});
