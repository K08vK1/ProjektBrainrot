# PROJEKT BRAINROT

## Opis Projektu
Aplikacja webowa typu CRUD stworzona w Node.js i Express.js do zarządzania listą wpisów "Brainrot" w bazie MongoDB.

## Technologie
* Backend: Node.js, Express.js
* Baza danych: MongoDB (Docker)
* Szablony: EJS
* ODM: Mongoose

## Instalacja i uruchomienie
1. Zainstaluj zależności: `npm install`
2. Uruchom bazę danych w Dockerze: 
   `docker run --name brainrots -p 27017:27017 -d mongo:4.4`
3. Uruchom aplikację: `node src/server.js`

## Endpointy API
* `GET /` - Strona główna z listą wpisów (obsługuje sortowanie i wyszukiwanie)
* `GET /add` - Formularz dodawania nowego wpisu
* `POST /add` - Proces zapisu wpisu do bazy
* `GET /edit/:id` - Formularz edycji istniejącego wpisu
* `POST /edit/:id` - Proces aktualizacji danych
* `POST /delete/:id` - Usunięcie wpisu z bazy danych

## Autor
Tomasz Kobak

## Licencja
MIT License - Copyright (c) 2025 Tomasz Kobak. Pełna treść znajduje się w sekcji poniżej.
(Tutaj możesz zostawić swój tekst licencji, który masz obecnie).
