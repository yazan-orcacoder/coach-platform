```mermaid
flowchart TB

    subgraph Presentation
        Controllers[Controllers]
        Guards[JWT Guards]
        DTOs[DTOs & Validation]
    end

    subgraph Application
        PlayerService
        CoachService
        GymService
        TrainingService
        MembershipService
        AuthService
    end

    subgraph Domain
        Entities[Entities]
        Interfaces[Repository Interfaces]
        BusinessRules[Business Rules]
    end

    subgraph Infrastructure
        TypeORM[TypeORM]
        PostgreSQL[(PostgreSQL)]
        JWT[JWT]
        FileStorage[Media Storage]
    end

    Presentation --> Application
    Application --> Domain
    Domain --> Infrastructure
```