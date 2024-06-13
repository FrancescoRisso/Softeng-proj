| Test case name                                                                  | Object(s) tested                          | Test level  |                Technique used                |
| :------------------------------------------------------------------------------ | :---------------------------------------- | :---------: | :------------------------------------------: |
| ReviewRoutes > add a new review                                                 | POST ezelectronics/reviews/:model         |    Unit     |                      WB                      |
| ReviewRoutes > retrieving all reviews of a product                              | POST ezelectronics/reviews/:model         |    Unit     |                      WB                      |
| ProductDAO > registerProduct > \*                                               | ProductDAO.registerProduct                |    Unit     | BB/equal partitioning, WB/statement coverage |
| ProductDAO > changeProductQuantity > \*                                         | ProductDAO.changeProductQuantity          |    Unit     |      BB/equal partitioning, BB/boundary      |
| ProductDAO > sellProduct > \*                                                   | ProductDAO.sellProduct                    |    Unit     | BB/equal partitioning, WB/statement coverage |
| ProductDAO > getProducts > \*                                                   | ProductDAO.getProducts                    |    Unit     | BB/equal partitioning, WB/statement coverage |
| ProductDAO > getAvailableProducts > \*                                          | ProductDAO.getAvailableProducts           |    Unit     | BB/equal partitioning, WB/statement coverage |
| ProductDAO > deleteAllProducts > \*                                             | ProductDAO.deleteAllProducts              |    Unit     | BB/equal partitioning, WB/statement coverage |
| ProductDAO > deleteProduct > \*                                                 | ProductDAO.deleteProduct                  |    Unit     | BB/equal partitioning, WB/statement coverage |
| ProductDAO > getProductByModel > \*                                             | ProductDAO.getProductByModel              |    Unit     | BB/equal partitioning, WB/statement coverage |
| ProductController > registerProducts > \*                                       | ProductController.registerProducts        |    Unit     |            BB/equal partitioning             |
| ProductController > changeProductQuantity > \*                                  | ProductController.changeProductQuantity   |    Unit     |            BB/equal partitioning             |
| ProductController > sellProduct > \*                                            | ProductController.sellProduct             |    Unit     |            BB/equal partitioning             |
| ProductController > getProducts > \*                                            | ProductController.getProducts             |    Unit     |            BB/equal partitioning             |
| ProductController > getAvailableProducts > \*                                   | ProductController.getAvailableProducts    |    Unit     |            BB/equal partitioning             |
| ProductController > deleteProduct > \*                                          | ProductController.deleteProduct           |    Unit     | BB/equal partitioning, WB/statement coverage |
| ProductController > deleteAllProducts > \*                                      | ProductController.deleteAllProducts       |    Unit     | BB/equal partitioning, WB/statement coverage |
| ProductRoutes > POST / > \*                                                     | POST /ezelectronics/products/             |    Unit     |            BB/equal partitioning             |
| ProductRoutes > PATCH /:model > \*                                              | PATCH /ezelectronics/products/:model      |    Unit     |            BB/equal partitioning             |
| ProductRoutes > PATCH /:model/sell > \*                                         | PATCH /ezelectronics/products/:model/sell |    Unit     |            BB/equal partitioning             |
| ProductRoutes > GET / > \*                                                      | GET /ezelectronics/products/              |    Unit     |            BB/equal partitioning             |
| ProductRoutes > GET /available > \*                                             | GET /ezelectronics/products/available     |    Unit     |            BB/equal partitioning             |
| ProductRoutes > DELETE / > \*                                                   | DELETE /ezelectronics/products/           |    Unit     |            BB/equal partitioning             |
| ProductRoutes > DELETE /:model > \*                                             | DELETE /ezelectronics/products/:model     |    Unit     |            BB/equal partitioning             |
| ProductDAO + db > registerProduct > \*                                          | ProductDAO.registerProduct                | Integration |            BB/equal partitioning             |
| ProductDAO + db > changeProductQuantity > \*                                    | ProductDAO.changeProductQuantity          | Integration |            BB/equal partitioning             |
| ProductDAO + db > sellProduct > \*                                              | ProductDAO.sellProduct                    | Integration |            BB/equal partitioning             |
| ProductDAO + db > getProducts > \*                                              | ProductDAO.getProducts                    | Integration |            BB/equal partitioning             |
| ProductDAO + db > getAvailableProducts > \*                                     | ProductDAO.getAvailableProducts           | Integration |            BB/equal partitioning             |
| ProductDAO + db > deleteAllProducts > \*                                        | ProductDAO.deleteAllProducts              | Integration |            BB/equal partitioning             |
| ProductDAO + db > deleteProduct > \*                                            | ProductDAO.deleteProduct                  | Integration |            BB/equal partitioning             |
| ProductDAO + db > getProductByModel > \*                                        | ProductDAO.getProductByModel              | Integration |            BB/equal partitioning             |
| ProductController + ProductDAO + db > registerProducts > \*                     | ProductController.registerProducts        | Integration |            BB/equal partitioning             |
| ProductController + ProductDAO + db > changeProductQuantity > \*                | ProductController.changeProductQuantity   | Integration |            BB/equal partitioning             |
| ProductController + ProductDAO + db > sellProduct > \*                          | ProductController.sellProduct             | Integration |            BB/equal partitioning             |
| ProductController + ProductDAO + db > getProducts > \*                          | ProductController.getProducts             | Integration |            BB/equal partitioning             |
| ProductController + ProductDAO + db > getAvailableProducts > \*                 | ProductController.getAvailableProducts    | Integration |            BB/equal partitioning             |
| ProductController + ProductDAO + db > deleteProduct > \*                        | ProductController.deleteProduct           | Integration |            BB/equal partitioning             |
| ProductController + ProductDAO + db > deleteAllProducts > \*                    | ProductController.deleteAllProducts       | Integration |            BB/equal partitioning             |
| ProductRoutes + ProductController + ProductDAO + db > "POST /" > \*             | POST /ezelectronics/products/             |     API     |            BB/equal partitioning             |
| ProductRoutes + ProductController + ProductDAO + db > "PATCH /:model" > \*      | PATCH /ezelectronics/products/:model      |     API     |            BB/equal partitioning             |
| ProductRoutes + ProductController + ProductDAO + db > "PATCH /:model/sell" > \* | PATCH /ezelectronics/products/:model/sell |     API     |            BB/equal partitioning             |
| ProductRoutes + ProductController + ProductDAO + db > "GET /" > \*              | GET /ezelectronics/products/              |     API     |            BB/equal partitioning             |
| ProductRoutes + ProductController + ProductDAO + db > "GET /available" > \*     | GET /ezelectronics/products/available     |     API     |            BB/equal partitioning             |
| ProductRoutes + ProductController + ProductDAO + db > "DELETE /" > \*           | DELETE /ezelectronics/products/           |     API     |            BB/equal partitioning             |
| ProductRoutes + ProductController + ProductDAO + db > "DELETE /:model" > \*     | DELETE /ezelectronics/products/:model     |     API     |            BB/equal partitioning             |
| ReviewRoutes + ReviewController + ReviewDAO + db > "POST /:model" > \*          | POST /ezelectronics/reviews/:model        |     API     |            BB/equal partitioning             |
| ReviewRoutes + ReviewController + ReviewDAO + db > "GET /:model" > \*           | GET /ezelectronics/reviews/:model         |     API     |            BB/equal partitioning             |
| ReviewRoutes + ReviewController + ReviewDAO + db > "DELETE /:model" > \*        | DELETE /ezelectronics/reviews/:model      |     API     |            BB/equal partitioning             |
| ReviewRoutes + ReviewController + ReviewDAO + db > "DELETE /:model/all" > \*    | DELETE/ezelectronics/reviews/:model/all   |     API     |            BB/equal partitioning             |
| ReviewRoutes + ReviewController + ReviewDAO + db > "DELETE /" > \*              | DELETE /ezelectronics/reviews/            |     API     |            BB/equal partitioning             |
