Feature: login functionality

    Background:
        Given The user navigate to the login page
        And All needed fields are visible


    Scenario Outline: Validate that the user can login successfully to the website using a valid password and a valid username
        When The user types <username> in username input field
        And The user types <password> in password input field
        And The user clicks on login button
        Then The user will be redirected to the inventory page

        Examples:
            | username        | password       |
            | "standard_user" | "secret_sauce" |
            | "visual_user"   | "secret_sauce" |
            | "problem_user"  | "secret_sauce" |


    Scenario Outline: Validate that the user can't login to the website with an invalid password or invalid username
        When The user types invalid <username> in username input field
        And The user types invalid <password> in password input field
        And The user clicks on login button
        Then The user should stay in login page
        And A validation message "Epic sadface: Username and password do not match any user in this service" should be shown

        Examples:
            | username         | password        |
            | "standard_user1" | "secret_sauce"  |
            | "visual_user"    | "secret_sauce1" |


