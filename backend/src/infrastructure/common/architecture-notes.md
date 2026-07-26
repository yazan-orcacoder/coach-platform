# Architecture Notes

This backend follows a layered structure intended to be easy to reason about and extend.

## Layers

- Domain: entities and core business concepts
- Application: use cases that orchestrate behavior
- Infrastructure: repositories, persistence, guards, filters, and external services
- Presentation: controllers and DTOs exposed through the API

## Key principles

- Dependency inversion through interfaces and injected services
- Use-case-driven application flow rather than controller-heavy logic
- Repository abstraction for persistence concerns
- Explicit exception handling through an infrastructure adapter

## Why it matters

This structure makes the system easier to evolve, test, and explain as a clean-architecture example in a portfolio.
