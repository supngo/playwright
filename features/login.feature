Feature: Login
  As a user I want to sign in so that I can manage my todos.

  Background:
    Given I am on the login page

  Scenario: Sign in with valid credentials
    When I sign in as "demo" with password "password123"
    Then I am on the todos page

  Scenario: Wrong password shows an error
    When I sign in as "demo" with password "wrong-password"
    Then I see the login error "Invalid username or password"
    And I am still on the login page
