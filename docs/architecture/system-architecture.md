```mermaid
flowchart TB
    Client["Ionic Mobile App"]
    Controller["Controllers"]
    UseCases["Application Use Cases"]
    Domain["Domain Layer"]
    Repo["Repository Interfaces"]
    Infra["Infrastructure"]
    DB[(PostgreSQL)]

    Client --> Controller
    Controller --> UseCases
    UseCases --> Domain
    UseCases --> Repo
    Repo --> Infra
    Infra --> DB
```