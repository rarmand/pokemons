# Pokémon Explorer

Projekt strony WWW do przeglądania Pokemonów.

## Uruchomienie

### Wymagania
- Node.js 16+ 
- npm lub yarn

### Instalacja i włączenie aplikacji

```bash
npm install
npm run dev
```

Aplikacja będzie dostępna pod adresem `http://localhost:5173`

### Build

```bash
npm run build
```

Zbudowany projekt trafi do folderu `dist/`

## Technologie

- **React 18** - biblioteka UI
- **TypeScript** - język programowania
- **Material-UI (MUI)** - biblioteka gotowych komponentów do uzyskania responsywność i accessibility
- **TanStack Query** - biblioteka do pobierania danych
- **Vite** - build tool
- **PokeAPI** - API - [PokeAPI v2](https://pokeapi.co/)

## Funkcjonalność

- Przeglądanie Pokemonów pobieranych z PokeAPI  
- Filtrowanie po typach  
- Wyszukiwanie po nazwie  
- Szczegóły Pokemona w modalu  
- Responsywny design  
- Ładowanie więcej elementów  

## Struktura projektu

```
src/
├── components/     # komponenty
├── utils/          # custom hooki, typy danych i pobieranie danych z API
├── styles/         # themes i style
├── App.tsx         # główna aplikacja
└── main.tsx        # start widoku
```
