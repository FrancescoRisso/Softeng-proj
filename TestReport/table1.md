<table>
	<thead>
		<tr>
			<th>Functional Requirement or scenario</th>
			<th>Test(s)</th>
		</tr>
	</thead>
	<tbody style='font-family:"Courier New"'>
		<tr>
			<td>FR1.1 Login</td>
			<td>-</td>
		</tr>
		<tr>
			<td>FR1.2 Logout</td>
			<td>-</td>
		</tr>
		<tr>
			<td>FR1.3 Create a new user account</td>
			<td>-</td>
		</tr>
		<tr>
			<td>FR2.1 Show the list of all users</td>
			<td>-</td>
		</tr>
		<tr>
			<td>FR2.2 Show the list of all users with a specific role</td>
			<td>-</td>
		</tr>
		<tr>
			<td>FR2.3 Show the information of a single user</td>
			<td>-</td>
		</tr>
		<tr>
			<td>FR2.4 Update the information of a single user</td>
			<td>-</td>
		</tr>
		<tr>
			<td>FR2.5 Delete a single non Admin user</td>
			<td>-</td>
		</tr>
		<tr>
			<td>FR2.6 Delete all non Admin users</td>
			<td>-</td>
		</tr>
		<tr>
			<td>FR3.1 Register a set of new products</td>
			<td>
				<ul>
					<li>ProductDAO > registerProduct > *</li>
					<li>ProductController > registerProducts > *</li>
					<li>ProductRoutes > POST / > *</li>
					<li>ProductDAO + db > registerProduct > *</li>
					<li>ProductController + ProductDAO + db > registerProducts > *</li>
					<li>ProductRoutes + ProductController + ProductDAO + db > "POST /" > *</li>
				</ul>
			</td>
		</tr>
		<tr>
			<td>FR3.2 Update the quantity of a product</td>
			<td>
				<ul>
					<li>ProductDAO > changeProductQuantity > *</li>
					<li>ProductController > changeProductQuantity > *</li>
					<li>ProductRoutes > PATCH /:model > *</li>
					<li>ProductDAO + db > changeProductQuantity > *</li>
					<li>ProductController + ProductDAO + db > changeProductQuantity > *</li>
					<li>ProductRoutes + ProductController + ProductDAO + db > "PATCH /:model" > *</li>
				</ul>
			</td>
		</tr>
		<tr>
			<td>FR3.3 Sell a product</td>
			<td>
				<ul>
					<li>ProductDAO > sellProduct > *</li>
					<li>ProductController > sellProduct > *</li>
					<li>ProductRoutes > PATCH /:model/sell > *</li>
					<li>ProductDAO + db > sellProduct > *</li>
					<li>ProductController + ProductDAO + db > sellProduct > *</li>
					<li>ProductRoutes + ProductController + ProductDAO + db > "PATCH /:model/sell" > *</li>
				</ul>
			</td>
		</tr>
		<tr>
			<td>FR3.4 Show the list of all products</td>
			<td>
				<ul>
					<li>ProductDAO > getProducts > Successfully get all available products</li>
					<li>ProductController > getProducts > No filtering > *</li>
					<li>ProductRoutes > GET / > *</li>
					<li>ProductDAO + db >  getProducts > *</li>
					<li>ProductController + ProductDAO + db > getProducts > No filtering > *</li>
					<li>ProductRoutes + ProductController + ProductDAO + db > "GET /" > Authentication > *</li>
					<li>ProductRoutes + ProductController + ProductDAO + db > "GET /" > No specific grouping > *</li>
					<li>ProductRoutes + ProductController + ProductDAO + db > "GET /" > Additional constraints > *</li>
				</ul>
			</td>
		</tr>
		<tr>
			<td>FR3.4.1 Show the list of all available products</td>
			<td>
				<ul>
					<li>ProductDAO > getAvailableProducts > Successfully get all available products</li>
					<li>ProductController > getAvailableProducts > No filtering > *</li>
					<li>ProductRoutes > GET /available > *</li>
					<li>ProductDAO + db > getAvailableProducts > *</li>
					<li>ProductController + ProductDAO + db > getAvailableProducts > No filtering > *</li>
					<li>ProductRoutes + ProductController + ProductDAO + db > "GET /available" > Authentication > *</li>
					<li>ProductRoutes + ProductController + ProductDAO + db > "GET /available" > No specific grouping > *</li>
					<li>ProductRoutes + ProductController + ProductDAO + db > "GET /available" > Additional constraints > *</li>
				</ul>
			</td>
		</tr>
		<tr>
			<td>FR3.5 Show the list of all products with the same category</td>
			<td>
				<ul>
					<li>ProductDAO > getProducts > Successfully filter by category</li>
					<li>ProductController > getProducts > Filter by category > *</li>
					<li>ProductController + ProductDAO + db > getProducts > Filter by category > *</li>
					<li>ProductRoutes + ProductController + ProductDAO + db > "GET /" > Grouping by category > *</li>
				</ul>
			</td>
		</tr>
		<tr>
			<td>FR3.5.1 Show the list of all available products with the same category</td>
			<td>
				<ul>
					<li>ProductDAO > getAvailableProducts > Successfully filter by category</li>
					<li>ProductController > getAvailableProducts > Filter by category > *</li>
					<li>ProductController + ProductDAO + db > getAvailableProducts > Filter by category > *</li>
					<li>ProductRoutes + ProductController + ProductDAO + db > "GET /available" > Grouping by category > *</li>
				</ul>
			</td>
		</tr>
		<tr>
			<td>FR3.5 Show the list of all products with the same model</td>
			<td>
				<ul>
					<li>ProductDAO > getProducts > Successfully filter by model</li>
					<li>ProductController > getProducts > Filter by model > *</li>
					<li>ProductController + ProductDAO + db > getProducts > Filter by model > *</li>
					<li>ProductRoutes + ProductController + ProductDAO + db > "GET /" > Grouping by model > *</li>
				</ul>
			</td>
		</tr>
		<tr>
			<td>FR3.5.1 Show the list of all available products with the same model</td>
			<td>
				<ul>
					<li>ProductDAO > getAvailableProducts > Successfully filter by model</li>
					<li>ProductController > getAvailableProducts > Filter by model > *</li>
					<li>ProductController + ProductDAO + db > getAvailableProducts > Filter by model > *</li>
					<li>ProductRoutes + ProductController + ProductDAO + db > "GET /available" > Grouping by model > *</li>
				</ul>
			</td>
		</tr>
		<tr>
			<td>FR3.7 Delete a product</td>
			<td>
				<ul>
					<li>ProductDAO > deleteProduct > *</li>
					<li>ProductController > deleteProduct > *</li>
					<li>ProductRoutes > DELETE /:model > *</li>
					<li>ProductDAO + db > deleteProduct > *</li>
					<li>ProductController + ProductDAO + db > deleteProduct > *</li>
					<li>ProductRoutes + ProductController + ProductDAO + db > "DELETE /:model" > *</li>
				</ul>
			</td>
		</tr>
		<tr>
			<td>FR3.8 Delete all products</td>
			<td>
				<ul>
					<li>ProductDAO > deleteAllProducts > *</li>
					<li>ProductController > deleteAllProducts > *</li>
					<li>ProductRoutes > DELETE / > *</li>
					<li>ProductDAO + db > deleteAllProducts > *</li>
					<li>ProductController + ProductDAO + db > deleteAllProducts > *</li>
					<li>ProductRoutes + ProductController + ProductDAO + db > "DELETE /" > *</li>
				</ul>
			</td>
		</tr>
		<tr>
			<td>FR4.1 Add a new review to a product</td>
			<td>
				<ul>
					<li>ReviewController > Correctly add a new Review</li>
					<li>ReviewController > Invalid review score</li>
					<li>ReviewRouter > add a new review</li>
					<li>ReviewRoutes + ReviewController + ReviewDAO + db > "POST /:model" > *</li>
				</ul>
			</td>
		</tr>
		<tr>
			<td>FR4.2 Get the list of all reviews assigned to a product</td>
			<td>
				<ul>
					<li>ReviewController > getProductReviews</li>
					<li>ReviewRouter > retrieving all reviews of a product</li>
					<li>ReviewRoutes + ReviewController + ReviewDAO + db > "GET /:model" > *</li>
				</ul>
			</td>
		</tr>
		<tr>
			<td>FR4.3 Delete a review given to a product</td>
			<td>
				<ul>
					<li>ReviewController > deletes the review</li>
					<li>ReviewRoutes + ReviewController + ReviewDAO + db > "DELETE /:model" > *</li>
				</ul>
			</td>
		</tr>
		<tr>
			<td>FR4.4 Delete all reviews of a product</td>
			<td>
				<ul>
					<li>ReviewController > deletes the review of product</li>
					<li>ReviewRoutes + ReviewController + ReviewDAO + db > "DELETE /:model/all" > *</li>
				</ul>
			</td>
		</tr>
		<tr>
			<td>FR4.5 Delete all reviews of all products</td>
			<td>
				<ul>
					<li>ReviewController > deletes the review of all products</li>
					<li>ReviewRoutes + ReviewController + ReviewDAO + db > "DELETE /" > *</li>
				</ul>
			</td>
		</tr>
		<tr>
			<td>FR5.1 Show the information of the current cart</td>
			<td>-</td>
		</tr>
		<tr>
			<td>FR5.2 Add a product to the current cart</td>
			<td>-</td>
		</tr>
		<tr>
			<td>FR5.3 Checkout the current cart</td>
			<td>-</td>
		</tr>
		<tr>
			<td>FR5.4 Show the history of the paid carts</td>
			<td>-</td>
		</tr>
		<tr>
			<td>FR5.5 Remove a product from the current cart</td>
			<td>-</td>
		</tr>
		<tr>
			<td>FR5.6 Delete the current cart</td>
			<td>-</td>
		</tr>
		<tr>
			<td>FR5.7 See the list of all carts of all users</td>
			<td>-</td>
		</tr>
		<tr>
			<td>FR5.8 Delete all carts</td>
			<td>-</td>
		</tr>
	</tbody>
