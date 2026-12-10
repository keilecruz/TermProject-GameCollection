# GameCollection

GameCollection is a full-stack web application that allows users to discover video games, view game details, and build their own personal game collections. Users can create accounts, log in, manage their collections, track their gaming progress, and write reviews.

## Live Application

**Deployed Application:** https://termproject-gamecollection.onrender.com/

**GitHub Repository:** https://github.com/keilecruz/TermProject-GameCollection

## External API 

**RAWG API (RAWG Video Games Database ):** https://rawg.io/apidocs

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

### Design Choices 

I decided to choose NextJs for the backend and React Client Components for the frontend to which allowed me to work within one framework. 
I used React Client Components to allow the website to have interactive features such as searching for games, user registration and login functionality, and allow users to have a collection of games. Meanwhile for the backend, I used Next.Js API routes to handle the requests and be able to communicate with the database. Lastly I choose Neon to store user accounts, games, collection, and reviews, and sessions, I even intergrated the RAWG API to allow users to search for games and view the games detailed information.

### Challenges

One of the main challenges I faced during this project was accidentally placing some of files in the wrong folders while testing the RAWG API. This caused a lot of confusion when trying to retrieve the game information since some files were not located where the application expected them to be. I had to go back through my project structure, locate the misplaced files, and organize them correctly to get everything working.

### Learning Outcomes

Through this project, I learned a lot in building a full-stack web development and how the different parts of a web application works together. Not only that but using Next.Js was a learning process since I was mostly used to working with Node.js, but I do think I learned a lot in how to use the API routes, React Client Components, and the PostgreSQL to build the frontend and backend of this website. Overall the project helped me understand the development process in building and designing/deploying a full-stack application.


### Future Work

For the future, I would've liked to add more social features for GameCollection such as allowing users to interact with each other specfically checking each other reviews, chat with one another, view profiles, and have a friendlist. I also would've allowed users more options into customizing their profiles. For an example, user's having a profile icon, edit their information, add a banner featuring their favorite games, or include a bio that shares more information about that user. I do think these additions would've made GameCollection more interactive and possibly created a community where users can share their gaming interests with one another.