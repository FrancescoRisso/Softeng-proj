
import { test, expect, jest } from "@jest/globals"
import UserController from "../../src/controllers/userController"
import UserDAO from "../../src/dao/userDAO"
import getProductReviews from '../../src/controllers/reviewController';
import { beforeEach, describe, it } from "node:test";
import { fail } from "node:assert";
jest.mock("../../src/dao/userDAO")




jest.mock('./path/to/dao'); // Replace with actual path to DAO (assuming it's in a separate file)

describe('getProductReviews', () => {
  let daoMock; // Mock object for the DAO

  beforeEach(() => {
    daoMock = jest.fn(); // Mock the getReviews function
    jest.spyOn(require('./path/to/dao'), 'default').mockReturnValue({ getReviews: daoMock }); // Mock the DAO module
  });

  it('resolves with an array of ProductReview objects on success', async () => {
    const expectedReviews = [
      { productId: 1, rating: 5, comment: 'Excellent product!' },
      { productId: 2, rating: 4, comment: 'Good value for money.' },
    ];

    daoMock.mockResolvedValueOnce(expectedReviews); // Mock successful DAO call

    const productReviews = await new getProductReviews();

    expect(productReviews).toEqual(expectedReviews); // Use toEqual for object comparison
    expect(daoMock).toHaveBeenCalledTimes(1); // Verify DAO call
    expect(daoMock).toHaveBeenCalledWith('someModel'); // Verify DAO call arguments
  });

  it('rejects with an error if the DAO call fails', async () => {
    const expectedError = new Error('Failed to get reviews');
    daoMock.mockRejectedValueOnce(expectedError);

    try {
      await new getProductReviews();
      fail('Expected test to throw an error');
    } catch (error) {
      expect(error).toEqual(expectedError); // Use toEqual for object comparison
    }

    expect(daoMock).toHaveBeenCalledTimes(1); // Verify DAO call
    expect(daoMock).toHaveBeenCalledWith('anotherModel'); // Verify DAO call arguments
  });
});



