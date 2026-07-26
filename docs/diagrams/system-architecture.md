```mermaid
flowchart TB

    Client[Mobile App / Web Client]

    API[NestJS REST API]

    Auth[JWT Authentication]

    Controllers[Controllers]

    Services[Business Services]

    Repositories[TypeORM Repositories]

    DB[(PostgreSQL Database)]

    Storage[File Storage]

    Client -->|HTTPS| API
    API --> Auth
    API --> Controllers

    Controllers --> Services
    Services --> Repositories
    Repositories --> DB

    Services --> Storage
```