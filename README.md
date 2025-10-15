
# 🔤 Word Finder App (React + Datamuse API)

A simple and interactive React app that lets you find **words similar to any word you type** — powered by the [Datamuse API](https://www.datamuse.com/api/).  
This project demonstrates how to fetch data from an external API in real time using React hooks (`useState`, `useEffect`).

---

## 🚀 Features

- 🌐 Fetches real-time word suggestions from the Datamuse API  
- ⚡ Instant search as you type  
- 🧠 Uses React Hooks for state and side-effect management  
- 🎨 Simple and clean UI built with CSS  
- 🪶 Lightweight — no extra dependencies beyond React  

---

## 🛠️ Technologies Used

- **React** (with Vite or Create React App)
- **JavaScript (ES6+)**
- **Datamuse API**
- **CSS**

---

## 📦 Installation and Setup

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/joetetteh/React.git
cd my-react

2️⃣ Install Dependencies

If you’re using npm:

npm install


Or with yarn:

yarn install

3️⃣ Start the Development Server
npm start


Then open your browser and visit http://localhost:3000

💻 Usage

Type any English word into the input box.

The app automatically fetches similar words from the Datamuse API.

Suggestions appear instantly below the input.

Try words like: happy, music, green to see related terms.

🧩 Example

Typing "fast" gives you suggestions like:

rapid
quick
swift
speedy
hasty

🧠 Code Overview

Main logic (in App.js):

useEffect(() => {
  async function API() {
    try {
      const url = `https://api.datamuse.com/words?sl=${word}`;
      const response = await fetch(url,{method:"GET"});
      const dat = await response.json();
      setData(dat);
    } catch (e) {
      console.error(e);
    }
  }

  API();
}, [word]);


This effect runs whenever the user types a new word, fetching similar ones and updating the data state.

🎨 Styling

The app uses a minimal CSS style (App.css) for a clean and readable interface.
You can easily customize the colors, font, or layout to your preference.

🔗 API Reference

Endpoint used:

https://api.datamuse.com/words?sl=<word>


Parameters:

sl – “Sounds like” parameter; returns words that sound similar.

Example Request:

GET https://api.datamuse.com/words?sl=music

📷 Preview

🧑‍💻 ## Author

Tetteh Isaac Pius (Joe Tetteh)
📧 tettehj360@gmail.com

💼 LinkedIn
 | 🐙 GitHub

🪪 License

This project is open-source and available under the MIT License
.

🌟 Star this repo if you found it helpful!

---


# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
