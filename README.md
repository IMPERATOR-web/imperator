# Trident — Modular Housing

React + Vite site with light/dark mode and TJ / RU / EN translations.
The **"Our house designs"** section on the home page has full CRUD (add, view, edit, delete). Its data comes from MockLab:

```
https://mocklab.kavsaracademy.tj/m/9ik29ey9735s/user
```

## Run

```bash
npm install
npm run dev
```

## API

Each record has these fields:

| Field         | Used as                                             |
|---------------|-----------------------------------------------------|
| `id`          | set by MockLab                                      |
| `img`         | card image (URL or uploaded image)                  |
| `fullname`    | card title                                          |
| `description` | card text                                           |
| `category`    | `garden` or `modular` – added by the app; records without it show under "Garden rooms" |

| Action | Request |
|---|---|
| Read   | `GET    /user?limit=100` |
| Create | `POST   /user` |
| Update | `PUT    /user/:id` |
| Delete | `DELETE /user/:id` |

The code lives in [src/services/housesApi.js](src/services/housesApi.js). MockLab allows 60 requests per minute per project, and the app retries once after a `429` response.
To use another endpoint, copy `.env.example` to `.env` and change `VITE_API_URL`.

## Structure

```
src/
  App.jsx                routes
  pages/                 one file per header link: Home, About, Gallery, Styles, Interior, Contact
  components/            Header, Footer, Hero, HouseDesigns (CRUD), HouseFormModal, Modal, ...
  context/               ThemeContext, LanguageContext, HousesContext
  services/housesApi.js  MockLab requests
  i18n/                  tj.js, ru.js, en.js
  styles/                global.css (theme variables), layout.css, home.css, pages.css
```
