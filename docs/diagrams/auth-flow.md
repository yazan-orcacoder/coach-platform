```mermaid
sequenceDiagram

    actor User
    participant Client
    participant AuthController
    participant AuthService
    participant AccountRepository
    participant PostgreSQL

    User->>Client: Enter email & password

    Client->>AuthController: POST /auth/login

    AuthController->>AuthService: validateUser()

    AuthService->>AccountRepository: findByEmail()

    AccountRepository->>PostgreSQL: SELECT account

    PostgreSQL-->>AccountRepository: Account

    AccountRepository-->>AuthService: User entity

    AuthService->>AuthService: Verify password

    AuthService->>AuthService: Generate JWT

    AuthService-->>AuthController: JWT Token

    AuthController-->>Client: 200 OK + Token

    Client-->>User: Login Successful
```