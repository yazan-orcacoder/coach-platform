```mermaid
sequenceDiagram

    actor Coach

    participant Client
    participant TrainingController
    participant TrainingService
    participant PlayerRepository
    participant TrainingRepository
    participant PostgreSQL

    Coach->>Client: Create Training Plan

    Client->>TrainingController: POST /trainings

    TrainingController->>TrainingService: createTraining()

    TrainingService->>PlayerRepository: findPlayer()

    PlayerRepository->>PostgreSQL: SELECT player

    PostgreSQL-->>PlayerRepository: Player

    PlayerRepository-->>TrainingService: Player

    TrainingService->>TrainingRepository: save(training)

    TrainingRepository->>PostgreSQL: INSERT training

    PostgreSQL-->>TrainingRepository: Created

    TrainingRepository-->>TrainingService: Training

    TrainingService-->>TrainingController: Success

    TrainingController-->>Client: 201 Created

    Client-->>Coach: Training Created
```