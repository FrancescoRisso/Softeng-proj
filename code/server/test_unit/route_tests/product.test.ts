import { describe, test, expect, jest, afterEach } from "@jest/globals";
import { app } from "../../index";

test("", () => {
	expect(1).toEqual(1);
});

jest.mock("../../src/controllers/productController");

afterEach(() => {
	jest.clearAllMocks();
});

// describe("productRoutes", () => {
// 	test("POST /", () => {
// 		// request(app).send()
// 		// expect();
// 	});
// });
