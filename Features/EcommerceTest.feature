Feature: Ecommerce Validations
    @Regression
    Scenario: Placing the order
        Given we are logged to Ecommerce Application with "testpidge@outlook.com"
        When Add "ZARA COAT 3" to cart
        Then Verify "ZARA COAT 3" is present in the cart
        When we enter all valid details and place the order
        Then Verify the order is present in the orderHistory
