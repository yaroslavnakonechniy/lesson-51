
Added icons to the project, toast notifications and react-idle-timer, after 30 seconds of inactivity from the posts page you will be redirected to the main page
Using useMemo to filter posts by userId, using useCallback to pass props(function handleChange).

Technologies 

  React
  TypeScript
  Vitest

  Project Structure

src/
│
├── components/
│   ├── useMemo/
│   │   ├── UseMemo
│   │   └── PostList
├── layout/
|   └── Layout
├── router/
|   └── router
├── types/
│   ├── postList.type
|   └── posts.type
└── App.tsx

Install project

  clone project:
    git@github.com:yaroslavnakonechniy/lesson-50.git

  Install dependencies:

    npm install
    npm i react-router-dom
    npm i axios
    npm install react-icons --save
    npm install react-toastify
    npm i sass
    npm install react-idle-timer

  Run dev server:

    npm run dev

  Open in browser:

    http://localhost:5173`