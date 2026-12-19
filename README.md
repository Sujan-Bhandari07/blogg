<div align="center">

<img width="100%" src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=6,11,20&height=240&section=header&text=QuickBlog&fontSize=62&fontColor=ffffff&fontAlignY=38&animation=twinkling&desc=A%20full%20stack%20blogging%20platform%20%C2%B7%20MERN&descSize=20&descAlignY=60" alt="QuickBlog"/>

<a href="https://github.com/Sujan-Bhandari07/quickblog">
  <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=20&duration=3000&pause=1000&color=00C2FF&center=true&vCenter=true&width=760&height=45&lines=Write+and+publish+blogs+in+minutes;Built+with+MongoDB%2C+Express%2C+React+and+Node;A+complete+full+stack+MERN+project;Simple.+Fast.+Clean." alt="Typing animation"/>
</a>

<br/>

![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![MERN](https://img.shields.io/badge/Stack-MERN-DC143C?style=for-the-badge)

<br/>

[About](#about) · [Features](#features) · [Tech Stack](#tech-stack) · [Getting Started](#getting-started) · [Environment Variables](#environment-variables) · [Project Structure](#project-structure) · [Roadmap](#roadmap)

</div>

<p align="center">
  <img src="https://user-images.githubusercontent.com/73097560/115834477-dbab4500-a447-11eb-908a-139a6edaec5c.gif" width="100%" alt="divider"/>
</p>

## About

**QuickBlog** is a full stack blogging application built with the **MERN stack**: MongoDB, Express.js, React and Node.js. It lets users create, read and manage blog posts through a fast, clean interface, backed by a REST API and a MongoDB database.

## Features

- Create, read, update and delete blog posts
- User authentication
- Browse all published blogs on the home page
- Read a full blog on its own page
- Responsive design for mobile and desktop
- REST API connecting the React frontend to the Express backend

> [!NOTE]
> Edit this list to match what QuickBlog actually does. Typical additions are an admin dashboard, image uploads, categories, comments, search, or an AI writing helper.

## Tech Stack

<table>
  <tr>
    <td><b>Frontend</b></td>
    <td><img src="https://skillicons.dev/icons?i=react,vite,tailwind&theme=dark" alt="Frontend"/></td>
  </tr>
  <tr>
    <td><b>Backend</b></td>
    <td><img src="https://skillicons.dev/icons?i=nodejs,express&theme=dark" alt="Backend"/></td>
  </tr>
  <tr>
    <td><b>Database</b></td>
    <td><img src="https://skillicons.dev/icons?i=mongodb&theme=dark" alt="Database"/></td>
  </tr>
  <tr>
    <td><b>Tools</b></td>
    <td><img src="https://skillicons.dev/icons?i=git,github,vscode&theme=dark" alt="Tools"/></td>
  </tr>
</table>

> [!NOTE]
> Update the frontend row to match your project. For example, remove Tailwind if you used plain CSS.

<p align="center">
  <img src="https://user-images.githubusercontent.com/73097560/115834477-dbab4500-a447-11eb-908a-139a6edaec5c.gif" width="100%" alt="divider"/>
</p>

## Getting Started

### Prerequisites

- Node.js (version 18 or higher)
- A MongoDB database, either local or on MongoDB Atlas
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/Sujan-Bhandari07/quickblog.git
cd quickblog
```

Install the backend dependencies:

```bash
cd server
npm install
```

Install the frontend dependencies:

```bash
cd ../client
npm install
```

### Run the project

Start the backend server in one terminal:

```bash
cd server
npm run dev
```

Start the frontend in another terminal:

```bash
cd client
npm run dev
```

Then open the local address shown in the frontend terminal.

## Environment Variables

Create a `.env` file in the `server` folder with values for the following:

| Variable | Purpose |
|:--|:--|
| `PORT` | Port the backend runs on |
| `MONGODB_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret used to sign login tokens |

If the frontend needs to know where the API lives, create a `.env` file in the `client` folder with `VITE_API_URL` set to your backend address.

> [!WARNING]
> Never commit your `.env` files. Add them to `.gitignore` so your database password and secrets stay private.

> [!NOTE]
> Rename or add variables to match your project, such as image upload or AI service keys.

## Project Structure

```text
quickblog/
├── client/                # React frontend
│   ├── public/
│   └── src/
│       ├── components/
│       ├── pages/
│       └── main.jsx
├── server/                # Node and Express backend
│   ├── models/            # MongoDB schemas
│   ├── routes/            # API routes
│   ├── controllers/       # Request handlers
│   ├── middleware/        # Auth and error handling
│   └── server.js
└── README.md
```

> [!NOTE]
> Adjust the folder names to match your actual project.

## How It Works

1. The **React** frontend shows the interface and sends requests to the API.
2. The **Express** server receives each request and runs the matching route.
3. **Node.js** handles the logic, including authentication and validation.
4. **MongoDB** stores users and blog posts, and the server sends the data back to the frontend.

## Roadmap

- [ ] Comments on blogs
- [ ] Categories and tags
- [ ] Search
- [ ] Image upload for blog covers
- [ ] Admin dashboard
- [ ] Deployment with a live demo link

## Contributing

Suggestions and improvements are welcome. Fork the repository, create a branch, commit your changes, and open a pull request.

## License

No license has been specified for this repository.

<p align="center">
  <img src="https://user-images.githubusercontent.com/73097560/115834477-dbab4500-a447-11eb-908a-139a6edaec5c.gif" width="100%" alt="divider"/>
</p>

<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&size=14&duration=4000&pause=1500&color=94A3B8&center=true&vCenter=true&width=480&height=30&lines=Write.+Publish.+Share.;Made+by+Sujan+Bhandari" alt="Footer"/>

<img width="100%" src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=6,11,20&height=110&section=footer&animation=twinkling" alt="Footer wave"/>

</div>