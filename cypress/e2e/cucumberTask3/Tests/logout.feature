Feature: Logout functionality

    Background:
        Given The user is logged in to the sauce website


    Scenario: Validate that the user can logout from the website successfully
        When The user clicks on the side menu button
        And The user clicks on logout button
        Then The user will be redirected to the login page


