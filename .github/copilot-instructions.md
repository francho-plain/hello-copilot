# GitHub Copilot Instructions

## General Coding Style

- Write all code in English (variables, functions, classes, comments)
- Use clear, descriptive variable and function names
- Prefer composition over inheritance
- Write self-documenting code without comments - code should be clear enough to not need them
- Follow SOLID principles and clean code practices
- Keep functions small and focused on a single responsibility

## Code Quality Standards

- Write code that is testable and maintainable
- Include error handling for edge cases
- Validate input parameters when appropriate
- Use type safety features when available in the language
- Avoid code duplication (DRY principle)

## Documentation

- Only add JSDoc/docstrings for public APIs when absolutely necessary
- Include examples in documentation when helpful
- Avoid inline comments - refactor code to be self-explanatory instead
- Keep README files up to date

## Testing

- Write unit tests for new features
- Follow the Arrange-Act-Assert pattern
- Use descriptive test names that explain the scenario
- Mock external dependencies appropriately

## Preferences

- Use modern language features and syntax
- Prefer async/await over raw promises
- Use const by default, let when mutation is needed, avoid var
- Favor functional programming patterns when appropriate
- Use template literals instead of string concatenation

## Security

- Never hardcode credentials or sensitive data
- Validate and sanitize user input
- Use parameterized queries to prevent SQL injection
- Follow principle of least privilege

## Performance

- Consider algorithmic complexity for large datasets
- Avoid premature optimization
- Profile before optimizing
- Cache expensive operations when appropriate

## Version Control

- Follow Conventional Commits specification (https://www.conventionalcommits.org/)
- Commit message format: `<type>: <subject>` followed by body and footer
- Types: feat, fix, docs, style, refactor, test, chore
- Write commit messages in English
- Keep commits atomic and focused
- Include original user prompts in commit footer when applicable
- Example format:
  ```
  feat: add user authentication
  
  - Implement login and logout functionality
  - Add JWT token validation
  - Create user session management
  
  Prompt: add authentication to the app
  ```
- Don't commit generated files or dependencies
