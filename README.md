# Yatri Car Rental – Assignment Project

This is a responsive car rental booking interface built as part of the Yatri frontend assignment. The project focuses on form handling, API integration, and clean UI structure using modern React and Next.js practices.

## Tech Stack

- Next.js (App Router)
- React
- Redux (for global form state)
- CSS Modules
- Geoapify Autocomplete API

## Features

- One-way and Round-trip booking modes
- City autocomplete for pickup and drop locations
- Independent dropdown suggestions for each input field
- Form state managed globally using Redux
- Responsive layout matching the provided design

## API Integration

City suggestions are powered by the Geoapify Autocomplete API, which fetches cities dynamically as the user types.

## Project Structure
app/
components/
redux/


- `components/` → UI components (form, dropdowns, tables)
- `redux/` → store, slices, and global state logic

## Setup Instructions

1. Clone the repository
2. Install dependencies


npm install


3. Create a `.env.local` file and add your Geoapify API key


NEXT_PUBLIC_GEOAPIFY_KEY=your_api_key_here


4. Run the development server


npm run dev


## Author

Built by Jarman Jot Singh as part of a frontend assignment submission.