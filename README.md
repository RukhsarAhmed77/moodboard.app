<div align="center">

<br />

<img src="public/MoodBoard-Transparent-BG.png" alt="Moodboard Logo" width="250" />

### *Your personal visual inspiration space*

A sleek, drag-and-drop moodboard app where you collect, arrange, and save images into beautiful visual boards — powered by React, Supabase, and the Unsplash API.

<br />

![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind_v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=black)

<br />

> 🚧 **Currently in active development** — new features dropping regularly!

<br />

---

</div>

## ✨ Features

- 🖼️ **Search millions of images** via the Unsplash API
- 📌 **Drag & drop cards** freely anywhere on the canvas
- 📋 **Multiple boards** — organize by theme, project, or mood
- 💾 **Auto-saves to Supabase** — your boards persist across sessions
- 🔐 **Auth system** — sign up, sign in, sign out securely
- 🗑️ **Delete boards and cards** with confirmation
- 👁️ **Image preview grid** on each board card
- ⚡ **Blazing fast** with Vite + React 19

<br />

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19 + Vite 7 |
| Styling | Tailwind CSS v4 |
| Database & Auth | Supabase |
| Drag & Drop | @dnd-kit/core |
| Routing | React Router v6 |
| Image Search | Unsplash API |
| UI Components | shadcn/ui |

<br />

---

## 🚀 Getting Started

### Prerequisites
- Node.js v18+
- A [Supabase](https://supabase.com) account
- An [Unsplash Developer](https://unsplash.com/developers) account

### 1. Clone the repo

```bash
git clone https://github.com/RukhsarAhmed77/moodboard-app.git
cd moodboard-app
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Create a `.env` file in the root of the project:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_UNSPLASH_KEY=your_unsplash_access_key
```

### 4. Set up Supabase database

Run this SQL in your Supabase **SQL Editor**:

```sql
create table public.boards (
  id bigint primary key generated always as identity,
  name text not null,
  images jsonb default '[]'::jsonb,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

alter table public.boards enable row level security;

create policy "Allow all operations"
  on public.boards for all
  using (true) with check (true);
```

### 5. Run the app

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) and start building! 🎉

<br />

---

## 📸 Screenshots

### Home Page
![Home](screenshots/Screenshot1.png)

### Board View
![Board](screenshots/screenshot2.png)

<br />

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Board.jsx          # Drag-and-drop canvas
│   ├── ImageCard.jsx      # Draggable image card
│   └── SearchPanel.jsx    # Unsplash image search
├── hooks/
│   └── useSupabase.js     # Supabase data logic
├── pages/
│   ├── Home.jsx           # Boards overview
│   ├── BoardPage.jsx      # Single board view
│   └── Login.jsx          # Auth page
├── lib/
│   └── supabase.js        # Supabase client
└── App.jsx
```

<br />

---

## 🗺️ Roadmap

- [x] Board creation & deletion
- [x] Unsplash image search
- [x] Drag & drop cards on canvas
- [x] Supabase persistence
- [x] Authentication
- [ ] Dark / light mode toggle
- [ ] Board emoji picker
- [ ] Image lightbox / zoom
- [ ] Public shareable board links
- [ ] Export board as image

<br />

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!
Feel free to open an issue or submit a pull request.

<br />

---

## 👤 Author

**Rukhsar Ahmed**

- GitHub: [@RukhsarAhmed77](https://github.com/RukhsarAhmed77)

<br />

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

<br />

<div align="center">

Made with ❤️ by Rukhsar Ahmed

⭐ If you like this project, give it a star on GitHub!

</div>
