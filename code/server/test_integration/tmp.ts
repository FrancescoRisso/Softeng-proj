import { describe, xdescribe, test, expect, afterEach, beforeEach } from "@jest/globals";
import {
	emptyDB,
	insertDefaultProduct,
	insertDefaultUsers,
	loginAs,
	NdaysAgo,
	query_db,
	today,
	tomorrow
} from "./utils";
import request from "supertest";
import { app } from "..";
import { Category } from "../src/components/product";

const baseURL = "/ezelectronics/products";

describe('"PATCH /:model/sell"', () => {
	describe("Authentication", () => {
		test("Successful (as admin)", async () => {
			const cookie = await loginAs("Admin");
			const body = { quantity: 5, sellingDate: today() };

			const res = request(app).patch(`${baseURL}/prod/sell`).set("Cookie", cookie).send(body);

			await expect(res).resolves.toBeDefined();
			expect((await res).status).toBe(200);

			const dbres = query_db("SELECT model, quantity FROM products ORDER BY model");
			await expect(dbres).resolves.toEqual([{ model: "prod", quantity: 5 }]);
		});

		test("Successful (as manager)", async () => {
			const cookie = await loginAs("Manager");
			const body = { quantity: 5, sellingDate: today() };

			const res = request(app).patch(`${baseURL}/prod/sell`).set("Cookie", cookie).send(body);

			await expect(res).resolves.toBeDefined();
			expect((await res).status).toBe(200);

			const dbres = query_db("SELECT model, quantity FROM products ORDER BY model");
			await expect(dbres).resolves.toEqual([{ model: "prod", quantity: 5 }]);
		});

		test("Wrong user type", async () => {
			const cookie = await loginAs("Customer");
			const body = { quantity: 5, sellingDate: today() };

			const res = request(app).patch(`${baseURL}/prod/sell`).set("Cookie", cookie).send(body);

			await expect(res).resolves.toBeDefined();
			expect((await res).status).toBe(401);
		});

		test("Unauthenticated", async () => {
			const body = { quantity: 5, sellingDate: today() };
			const res = request(app).patch(`${baseURL}/prod/sell`).send(body);

			await expect(res).resolves.toBeDefined();
			expect((await res).status).toBe(401);
		});
	});

	describe("Errors in model parameter", () => {
		test("Missing field", async () => {
			const cookie = await loginAs("Manager");
			const body = { quantity: 5, sellingDate: today() };

			const res = request(app).patch(`${baseURL}//sell`).set("Cookie", cookie).send(body);

			await expect(res).resolves.toBeDefined();
			expect((await res).status).toBe(404);
		});
	});

	describe("Errors in body.quantity", () => {
		test("Missing field", async () => {
			const cookie = await loginAs("Manager");
			const body = { sellingDate: today() };

			const res = request(app).patch(`${baseURL}/prod/sell`).set("Cookie", cookie).send(body);

			await expect(res).resolves.toBeDefined();
			expect((await res).status).toBe(422);
		});

		test("Empty field", async () => {
			const cookie = await loginAs("Manager");
			const body = { quantity: "", sellingDate: today() };

			const res = request(app).patch(`${baseURL}/prod/sell`).set("Cookie", cookie).send(body);

			await expect(res).resolves.toBeDefined();
			expect((await res).status).toBe(422);
		});

		test("Wrong type (string)", async () => {
			const cookie = await loginAs("Manager");
			const body = { quantity: "test", sellingDate: today() };

			const res = request(app).patch(`${baseURL}/prod/sell`).set("Cookie", cookie).send(body);

			await expect(res).resolves.toBeDefined();
			expect((await res).status).toBe(422);
		});

		test("Wrong type (float)", async () => {
			const cookie = await loginAs("Manager");
			const body = { quantity: 1.5, sellingDate: today() };

			const res = request(app).patch(`${baseURL}/prod/sell`).set("Cookie", cookie).send(body);

			await expect(res).resolves.toBeDefined();
			expect((await res).status).toBe(422);
		});

		test("Quantity = 0", async () => {
			const cookie = await loginAs("Manager");
			const body = { quantity: 0, sellingDate: today() };

			const res = request(app).patch(`${baseURL}/prod/sell`).set("Cookie", cookie).send(body);

			await expect(res).resolves.toBeDefined();
			expect((await res).status).toBe(422);
		});

		test("Negative quantity", async () => {
			const cookie = await loginAs("Manager");
			const body = { quantity: -1, sellingDate: today() };

			const res = request(app).patch(`${baseURL}/prod/sell`).set("Cookie", cookie).send(body);

			await expect(res).resolves.toBeDefined();
			expect((await res).status).toBe(422);
		});
	});

	describe("Errors in body.sellingDate", () => {
		test("Missing field", async () => {
			const cookie = await loginAs("Manager");
			const body = { quantity: 5 };

			const res = request(app).patch(`${baseURL}/prod/sell`).set("Cookie", cookie).send(body);

			await expect(res).resolves.toBeDefined();
			expect((await res).status).toBe(200);
			expect((await res).body).toEqual({ quantity: 5 });

			const dbres = query_db("SELECT model, quantity FROM products ORDER BY model");
			await expect(dbres).resolves.toEqual([{ model: "prod", quantity: 5 }]);
		});

		test("Empty field", async () => {
			const cookie = await loginAs("Manager");
			const body = { quantity: 5, sellingDate: "" };

			const res = request(app).patch(`${baseURL}/prod/sell`).set("Cookie", cookie).send(body);

			await expect(res).resolves.toBeDefined();
			expect((await res).status).toBe(422);
		});

		test("Wrong type", async () => {
			const cookie = await loginAs("Manager");
			const body = { quantity: 5, sellingDate: 123 };

			const res = request(app).patch(`${baseURL}/prod/sell`).set("Cookie", cookie).send(body);

			await expect(res).resolves.toBeDefined();
			expect((await res).status).toBe(422);
		});

		test("Not a date", async () => {
			const cookie = await loginAs("Manager");
			const body = { quantity: 5, sellingDate: "test" };

			const res = request(app).patch(`${baseURL}/prod/sell`).set("Cookie", cookie).send(body);

			await expect(res).resolves.toBeDefined();
			expect((await res).status).toBe(422);
		});

		test("Wrong date format", async () => {
			const cookie = await loginAs("Manager");
			const tod = today();
			const today_wrong = tod[8] + tod[9] + "-" + tod[5] + tod[6] + "-" + tod[0] + tod[1] + tod[2] + tod[3];
			const body = { quantity: 5, sellingDate: today_wrong };

			const res = request(app).patch(`${baseURL}/prod/sell`).set("Cookie", cookie).send(body);

			await expect(res).resolves.toBeDefined();
			expect((await res).status).toBe(422);
		});
	});

	describe("Additional constraints", () => {
		test("Model does not exist", async () => {
			const cookie = await loginAs("Manager");
			const body = { quantity: 1, sellingDate: today() };

			const res = request(app).patch(`${baseURL}/prod_invalid/sell`).set("Cookie", cookie).send(body);

			await expect(res).resolves.toBeDefined();
			expect((await res).status).toBe(404);
		});

		test("Date is in the future", async () => {
			const cookie = await loginAs("Manager");
			const body = { quantity: 5, sellingDate: tomorrow() };

			const res = request(app).patch(`${baseURL}/prod/sell`).set("Cookie", cookie).send(body);

			await expect(res).resolves.toBeDefined();
			expect((await res).status).toBe(400);
		});

		test("Date is before arrivalDate", async () => {
			const cookie = await loginAs("Manager");
			const body = { quantity: 5, sellingDate: NdaysAgo(10) };

			const res = request(app).patch(`${baseURL}/prod/sell`).set("Cookie", cookie).send(body);

			await expect(res).resolves.toBeDefined();
			expect((await res).status).toBe(400);
		});
	});
});
