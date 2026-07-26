```mermaid
sequenceDiagram

participant Client
participant Controller
participant UseCase
participant Repository
participant Database

Client->>Controller: HTTP Request

Controller->>UseCase: Execute

UseCase->>Repository: Find / Save

Repository->>Database: SQL

Database-->>Repository: Result

Repository-->>UseCase: Entity

UseCase-->>Controller: Response DTO

Controller-->>Client: HTTP Response
```
