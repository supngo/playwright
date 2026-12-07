Feature: Todos
  As a user I want to keep a list of todos so that I remember what to do.

  Background:
    Given the todo list is empty
    And I open the todo page

  Scenario: Add a todo
    When I add the todo "Buy milk"
    Then the todo list has 1 item
    And I see the todo "Buy milk"
    And the counter shows "1 item left"

  Scenario: Complete a todo
    Given I add the todos:
      | Write tests |
      | Ship it     |
    When I complete the todo "Write tests"
    Then the todo "Write tests" is marked done
    And the counter shows "1 item left"

  Scenario: Delete a todo
    Given I add the todo "Temporary task"
    When I delete the todo "Temporary task"
    Then the todo list has 0 items

  # Data-driven example: the scenario runs once per row in Examples.
  Scenario Outline: The title is shown exactly as typed: <title>
    When I add the todo "<title>"
    Then the todo title is shown exactly as "<title>"

    Examples:
      | title                                |
      | Short                                |
      | A much longer todo title with spaces |
      | Ünïcödé ✓                            |
