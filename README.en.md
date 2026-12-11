<a href="README.md">Français</a>

# Next.js Dashboard Application

Interactive web application with sidebar navigation, product list, shopping cart, search, and static pages.

## Context

**Course**: Server-Side Web Framework (Next.js)  
**Session**: Winter 2027  
**Institution**: Collège Ahuntsic (Web Programming AEC)

**Teamwork**: None (individual project)  
**Provided by instructor**: Basic Next.js App Router structure with shared header and footer

## Features

- Shared header and footer
- Interactive product list and shopping cart
- User page and command button
- About and search pages
- Dashboard with sidebar navigation and counter

## Technologies

Next.js 16, React 19, JavaScript, CSS

## Running the Project

```bash
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

## Structure

```
src/
└── app/
    ├── components/  # Buttons, lists, cart, users
    ├── dashboard/   # Pages with sidebar navigation
    ├── produit/     # Product page
    ├── recherche/   # Search system
    ├── user/        # User page
    ├── about/       # About page
    ├── page.js      # Home page
    └── layout.js    # Root layout
```

## License

MIT – see [LICENSE](LICENSE)