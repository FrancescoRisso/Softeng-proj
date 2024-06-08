


import {describe, expect, jest, test} from "@jest/globals"

import db from "../../src/db/db"
import {Database} from "sqlite3"
import reviewDAO from "../../src/dao/reviewDAO";

import { ProductReview } from "../../src/components/review";

import { ExistingReviewError } from "../../src/errors/reviewError";

import ReviewController from "../../src/controllers/reviewController";
import getProductReviews from '../../src/controllers/reviewController';

import { beforeEach, it } from "node:test";
import { fail } from "node:assert";

jest.mock("../../src/db/db.ts")
jest.mock("../../src/errors/cartError.ts")
jest.mock("../../src/dao/reviewDAO")







jest.mock("../dao/reviewDAO", () => {
  return jest.fn().mockImplementation(() => {
    return {
      userHasReview: jest.fn(),
      addReview: jest.fn(),
    };
  });
});

describe("ReviewController", () => {
  let reviewController: ReviewController;
  let reviewDAO: reviewDAO;
  const mockUser: User = { username: "testUser", role: "customer" };

  beforeEach(() => {
    reviewController = new ReviewController();
    reviewDAO = new reviewDAO();
  });

  test("addReview should resolve when adding a new review", async () => {
    reviewDAO.userHasReview.mockResolvedValueOnce(false);

    reviewDAO.addReview.mockResolvedValueOnce(true);
    const productReview = new ProductReview(
      "model123",
      "testUser",
      5,
      new Date().toISOString(),
      "Great product!"
    );

    await expect(
      reviewController.addReview("model123", mockUser, 5, "Great product!")
    ).resolves.toEqual(true);

    expect(reviewDAO.userHasReview).toHaveBeenCalledWith(
      "model123",
      "testUser"
    );
    expect(reviewDAO.addReview).toHaveBeenCalledWith(productReview);
  });

  test("addReview should reject with ExistingReviewError when user has already reviewed", async () => {
    reviewDAO.userHasReview.mockResolvedValueOnce(true);

    await expect(
      reviewController.addReview("model123", mockUser, 5, "Great product!")
    ).rejects.toBeInstanceOf(ExistingReviewError);

    expect(reviewDAO.userHasReview).toHaveBeenCalledWith(
      "model123",
      "testUser"
    );
    expect(reviewDAO.addReview).not.toHaveBeenCalled();
  });
});