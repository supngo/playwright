@api
Feature: Todos API
  These scenarios call the REST API directly, so no browser page is opened
  (except in the last one, which checks API data in the UI).

  Background:
    Given the todo list is empty

  Scenario: Create and list todos
    When I create the todo "From the API" through the API
    Then the response status is 201
    And the response is the todo "From the API", not done
    And the API lists 1 todo

  Scenario: Reject a todo without a title
    When I create a todo without a title through the API
    Then the response status is 400

  Scenario: Reject bad login credentials
    When I sign in through the API as "demo" with password "nope"
    Then the response status is 401

  # Mixing API and UI: set up data through the API, then check it in the browser.
  Scenario: A todo created through the API shows in the UI
    Given I create the todo "Seeded by API" through the API
    When I open the todo page
    Then I see the todo "Seeded by API"
