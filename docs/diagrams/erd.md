```mermaid
erDiagram

    ACCOUNT {
        int accountID PK
        string email
        string password
        enum role
        enum active
        string phoneNumber
        string profileImage
        int coins
    }

    PLAYER {
        int playerID PK
        string firstName
        string lastName
        int age
        enum gender
        float weight
        float height
    }

    COACH {
        int coachID PK
        string firstName
        string lastName
        int age
        enum gender
        int yearsOfExperience
        decimal price
    }

    GYM {
        int gymID PK
        string name
        string address
        string phoneNumber
        decimal latitude
        decimal longitude
        decimal price
    }

    CATEGORY {
        int categoryID PK
        string name
        string icon
    }

    MEMBERSHIP {
        int membershipID PK
        int playerID FK
        int gymID FK
        decimal fee
        decimal paid
        date startDate
        date endDate
        enum status
    }

    ENROLLMENT {
        int enrollmentID PK
        int coachID FK
        int gymID FK
        decimal salary
        enum status
    }

    TRAINING {
        int trainingID PK
        int playerID FK
        int coachID FK
        date startDate
        enum status
    }

    PROGRAM {
        int programID PK
        string name
        string description
        date startDate
        date endDate
    }

    DIET {
        int dietID PK
        string name
        string description
        date startDate
        date endDate
    }

    RATING {
        int ratingID PK
        decimal value
    }

    EXERCISE {
        int exerciseID PK
        string name
        enum muscle
        string video
    }

    MEDIA {
        int mediaID PK
        string path
        enum type
    }

    TRANSACTION {
        int transactionID PK
        int coins
        enum status
    }

    ACCOUNT ||--o| PLAYER : owns
    ACCOUNT ||--o| COACH : owns
    ACCOUNT ||--o| GYM : owns

    CATEGORY ||--o{ COACH : classifies

    PLAYER ||--o{ MEMBERSHIP : has
    GYM ||--o{ MEMBERSHIP : offers

    COACH ||--o{ ENROLLMENT : works_at
    GYM ||--o{ ENROLLMENT : employs

    PLAYER ||--o{ TRAINING : receives
    COACH ||--o{ TRAINING : provides

    TRAINING ||--o{ PROGRAM : contains
    TRAINING ||--o{ DIET : contains
    TRAINING ||--o{ RATING : receives

    ACCOUNT ||--o{ TRANSACTION : sends
    ACCOUNT ||--o{ TRANSACTION : receives
```