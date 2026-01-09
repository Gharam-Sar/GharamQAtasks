Feature: Checkout functionality

    Background:
        Given The user is logged in to the sauce website


    Scenario: Validate that the user can add a product and checkout successfully
        When The user clicks on the add to cart button for the first product
        And The user clicks on the cart button
        And The user clicks on checkout button
        And The user types first name in first name input field
        And The user types last name in last name input field
        And The user types postal code in postal code input field
        And The user clicks on continue button
        And The user clicks on finish button
        Then The user will be redirected to the checkout complete page and the message "Thank you for your order!" should be shown



