# GameCollection

GameCollection is a full-stack web application that allows users to discover video games, view game details, and build their own personal game collections. Users can create accounts, log in, manage their collections, track their gaming progress, and write reviews.

## Live Application

**Deployed Application:** https://termproject-gamecollection.onrender.com/

**GitHub Repository:** https://github.com/keilecruz/TermProject-GameCollection

## Set-Up Instructions

### 1. Clone the Repository

```bash

git clone https://github.com/keilecruz/TermProject-GameCollection.git

```

### 2. Navigate to the Project Directory

```bash

cd TermProject-GameCollection

```

### 3. Install Dependencies

```bash

npm install


```

### 4. Configure Environment Variables

Create a `.env` file in the root directory of the project.

Add the following variables:

```env

DATABASE_URL=your_neon_database_connection_string
RAWG_API_KEY=your_rawg_api_key

```

Replace the placeholder values with your actual Neon PostgreSQL connection string and RAWG API key.

### 5. Set Up the Database

Create a PostgreSQL database using Neon.

Run the database SQL commands to create the following tables:

- `users`
- `games`
- `collections`
- `reviews`
- `sessions`

### 6. Start the Development Server

```bash

npm run dev

```

Open your browser and visit:

http://localhost:3000

## Reflection 

