from slugify import slugify

N_UC_before = 0


class UseCase:
    def __init__(self, name, actors, pre, post, nominal, variants, exceptions) -> None:
        self.name = name
        self.actors = actors
        self.pre = pre
        self.post = post
        self.nominal = nominal
        self.variants = variants
        self.exceptions = exceptions

    def fullName(self, index):
        return f"Use case {index}, UC{index}: {self.name}"

    def link(self, index):
        return f"[{self.fullName(index)}](#{slugify(self.fullName(index))})"

    def getScenarios(self):
        return self.nominal + self.variants + self.exceptions

    def details(self, index, f):
        f.write(f"### {self.fullName(index)}\n\n")
        f.write(f"|Actors involved|{self.actors}\n")
        f.write("|:-:|:-|\n")
        f.write(f"|Precondition|{self.pre}|\n")
        f.write(f"|Post condition|{self.post}|\n")
        f.write(
            f"|Nominal Scenario|{ ', '.join([ s.link(index, id+1) for (id, s) in enumerate(self.nominal)])}|\n"
        )
        f.write(
            f"|Variants|{ ', '.join([ s.link(index, id+1 + len(self.nominal)) for (id, s) in enumerate(self.variants)])}|\n"
        )
        f.write(
            f"|Exceptions|{ ', '.join([ s.link(index, id+1 + len(self.nominal+self.variants)) for (id, s) in enumerate(self.exceptions)])}|\n\n"
        )

        for id, s in enumerate(self.nominal):
            s.details(index, id + 1, f)
        for id, s in enumerate(self.variants):
            s.details(index, id + 1 + len(self.nominal), f)
        for id, s in enumerate(self.exceptions):
            s.details(index, id + 1 + len(self.nominal + self.variants), f)


class Scenario:
    def __init__(self, name: str, pre: str, post: str, steps: list[str]):
        self.name = name
        self.pre = pre
        self.post = post
        self.steps = steps

    def code(self, UCindex, index):
        return f"Scenario {UCindex}.{index}"

    def fullName(self, UCindex, index):
        return f"{self.code(UCindex, index)}: {self.name}"

    def link(self, UCindex, index):
        return f"[{self.fullName(UCindex, index)}](#{slugify(self.fullName(UCindex, index).replace('.', ''))})"

    def details(self, UCindex, index, f):
        f.write(f"##### {self.fullName(UCindex, index)}\n\n")
        f.write(f"|{self.code(UCindex, index)}|{self.name}\n")
        f.write("|:-:|:-|\n")
        f.write(f"|Precondition|{self.pre}|\n")
        f.write(f"|Post condition|{self.post}|\n")
        f.write("|Step#|Description|\n")
        for stepNo, step in enumerate(self.steps):
            f.write(f"|{stepNo+1}|{step}|\n")
        f.write("\n")


def UseCases(type, f):
    if type not in ["links", "text"]:
        print("UseCases type must be 'links' or 'text'")
        return

    for ucID, UC in enumerate(UCs):
        if type == "links":
            f.write(f"\t- {UC.link(ucID + 1 + N_UC_before)}\n")
            for sID, scenario in enumerate(UC.getScenarios()):
                f.write(f"\t\t- {scenario.link(ucID+1 + N_UC_before, sID+1)}\n")

        else:
            UC.details(ucID + 1 + N_UC_before, f)


UCs = [
    UseCase(
        "Customer starts payment",
        "Customer",
        "Customer is logged in and has a cart with at least a product",
        "",
        nominal=[
            Scenario(
                "Customer has no promotions",
                "Customer is logged in and has a cart with at least a product",
                "Customer procedes to the chosen payment system",
                [
                    "Customer goes to check out its cart",
                    "System shows that no promotions are available",
                    "System shows the final price of the cart",
                    "System displays all the available payment methods",
                    "Customer procedes to pay with the chosen payment method",
                ],
            ),
        ],
        variants=[],
        exceptions=[
            Scenario(
                "Customer does not proceed to payment",
                "Customer is logged in and has a cart with at least a product",
                "Customer undoes all the preparation of the payment",
                [
                    "Customer goes to check out its cart",
                    "System shows the available promotions",
                    "Customer aborts the payment",
                ],
            ),
        ],
    ),
    UseCase(
        "Customer pays with chosen payment system",
        "Customer",
        "Customer pays with chosen payment system",
        "",
        nominal=[
            Scenario(
                "Customer pays via card",
                'Customer starts payment with option "card"',
                "Order is sent",
                [
                    "Customer inserts the card details",
                    "System negotiates the payment with the bank",
                    "System receives payment from the bank",
                    "Order is sent",
                ],
            )
        ],
        variants=[
            Scenario(
                "Customer pays via PayPal",
                'Customer starts payment with option "PayPal"',
                "Order is sent",
                [
                    "Customer logs in with its PayPal account",
                    "System negotiates the payment with the PayPal API",
                    "System receives payment from PayPal",
                    "Order is sent",
                ],
            ),
            Scenario(
                "Customer pays in cash",
                'Customer starts payment with option "cash"',
                "Order is given to the customer",
                [
                    "System generates a QR code for the cart",
                    "Customer goes to the physical shop and pays for the order",
                    "Store owner gives the products to the customer",
                ],
            ),
        ],
        exceptions=[
            Scenario(
                "Payment fails",
                "Customer starts payment with a specific payment mode",
                "Cart payment is undone, all used discounts are restored",
                ["Customer or payment system block the payment"],
            )
        ],
    ),
    UseCase(
        "Customer tracks and receives the order",
        "Customer",
        "Customer is logged in, and has a order which is being delivered",
        "",
        nominal=[
            Scenario(
                "Customer tracks and receives the order",
                "Customer is logged in, and has a order which is being delivered",
                "Customer receives its order",
                [
                    "Customer checks the expected delivery time",
                    "Customer checks where its order is",
                    "Order leaves the shop",
                    'System sends a message to the customer saying "order left the shop"',
                    "Order is delivered to the customer",
                    'System sends a message to the customer saying "order delivered"',
                    "Customer confirms to have received the order",
                ],
            )
        ],
        variants=[],
        exceptions=[
            Scenario(
                "Order is not delivered",
                "Customer is logged in, and has a order which is being delivered",
                "Order is not delivered, customer receives a refund",
                [
                    "The shipment company cannot deliver the order",
                    "Shipment company returns the order at the shop",
                    'System sends a message to the customer saying "order could not be delivered"',
                    "System refunds the customer",
                    'System sends a message to the customer saying "you have been refunded"',
                ],
            )
        ],
    ),
    UseCase(
        "Shop owner manages stock",
        "Shop owner",
        "Shop owner is logged in",
        "",
        nominal=[
            Scenario(
                "Shop owner analyzes statistics about sales",
                "Shop owner is logged in",
                "Shop owner has a clear view of the sales statistics",
                [
                    "Shop owner checks sales history for the most and least sold products",
                    "Shop owner checks sales predictions for the most and least sold products",
                ],
            )
        ],
        variants=[
            Scenario(
                "Shop owner checks stock and orders products",
                "Shop owner is logged in",
                "Shop owner has ordered some products",
                [
                    "Shop owner checks stock for all products sold on the website",
                    "Shop owner orders the products that are running low",
                    "Shop owner orders the products that are forcasted to run out in the next month",
                    "Shop owner sets up some recurrent products",
                ],
            )
        ],
        exceptions=[],
    ),
    UseCase(
        "Customer needs support",
        "Customer",
        "Customer is logged in",
        "",
        nominal=[
            Scenario(
                "Customer's problem is solved in the FAQs",
                "Customer is logged in",
                "Customer's problem is solved by FAQs",
                [
                    "Customer wants to know how much time he has for doing a return",
                    "Customer searches within the FAQs",
                    "The FAQs contain the answer: 30 days",
                ],
            )
        ],
        variants=[
            Scenario(
                "Customer's problem is solved by the AI chatbot",
                "Customer is logged in",
                "Customer's problem is solved by the chatbot",
                [
                    "Customer wants to buy a product in the shop, but cannot find it",
                    "Customer asks the AI chatbot where to find the product in the website",
                    "AI chatbot replies with the correct category",
                    "Customer adds the product to the cart",
                ],
            ),
            Scenario(
                "Customer wants ticket support",
                "Customer is logged in",
                "Customer's problem is solved via ticket",
                [
                    "Customer asks the AI chatbot if he can cancel a pending order",
                    "AI chatbot replies that it cannot handle cancellations",
                    "AI chatbot proposes to either open a ticket, or request a live chat",
                    "Customer opens a ticket",
                    "Shop owner cancels the order",
                    "Shop owner replies to the ticket to notify the customer",
                ],
            ),
            Scenario(
                "Customer wants live chat support",
                "Customer is logged in",
                "Customer's problem is solved via live chat",
                [
                    "Customer has received a faulty product",
                    "Customer asks the AI chatbot if he can return the product",
                    "AI chatbot replies that it cannot handle returns",
                    "AI chatbot proposes to either open a ticket, or request a live chat",
                    "Customer opens live chat, attaching pictures of the faulty product",
                    "Shop owner replies to the customer instructing how to return the product",
                ],
            ),
        ],
        exceptions=[],
    ),
]


if __name__ == "__main__":
    with open("out.md", "w") as f:
        f.write("- tmp\n")
        UseCases("links", f)
        f.write("\n\n\n\n")
        UseCases("text", f)
