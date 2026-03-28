# Reiseplaner

Webbasiertes Trip-Itinerary-System auf Basis von MongoDB (Document Store).

## Tech-Stack

| Schicht   | Technologie                                      |
|-----------|--------------------------------------------------|
| Frontend  | React 18 + TypeScript + Vite + React Router      |
| Backend   | NestJS 10 + TypeScript                           |
| Datenbank | MongoDB (Mongoose ODM via @nestjs/mongoose)      |
| Auth      | JWT (Passport + @nestjs/jwt)                     |

## Projektstruktur

```
apps/
  backend/                 # NestJS REST API (TypeScript)
    src/
      auth/                # Auth Module (Controller, Service, Guard, Strategy, DTOs)
      decorators/          # Custom Decorators (@TripRole)
      guards/              # TripAccessGuard
      members/             # Members Module (Controller, Service, DTOs)
      schemas/             # Mongoose Schemas (User, Trip, TripItem)
      trip-items/          # TripItems Module (Controller, Service, DTOs)
      trips/               # Trips Module (Controller, Service, DTOs)
      app.module.ts        # Root Module
      main.ts              # Einstiegspunkt (NestFactory)
  frontend/                # React SPA (TypeScript)
    src/
      api/                 # Typisierter API Client
      components/          # Wiederverwendbare Komponenten (.tsx)
      context/             # Auth Context (React Context + Provider)
      pages/               # Seiten (Dashboard, TripDetail, Login, Register)
      types/               # TypeScript Interfaces & Types
    index.html
```

## Voraussetzungen

- Node.js >= 18
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (für MongoDB)

## MongoDB mit Docker starten

Das Projekt nutzt MongoDB als Datenbank. Am einfachsten lässt sich MongoDB über Docker Desktop betreiben:

1. **Docker Desktop starten** — Öffne Docker Desktop und warte bis das Icon im System Tray grün ist.
2. **MongoDB-Container starten:**

```bash
docker run -d --name reiseplaner-mongo -p 27017:27017 mongo:7
```

Das startet einen MongoDB 7 Container im Hintergrund auf Port `27017`.

**Nützliche Docker-Befehle:**

```bash
# Container-Status prüfen
docker ps

# Container stoppen
docker stop reiseplaner-mongo

# Container wieder starten (Daten bleiben erhalten)
docker start reiseplaner-mongo

# Container komplett entfernen (Daten gehen verloren!)
docker rm -f reiseplaner-mongo
```

> **Hinweis:** Standardmäßig verbindet sich das Backend mit `mongodb://localhost:27017/reiseplaner`.
> Dies kann in `apps/backend/.env` über die Variable `MONGODB_URI` angepasst werden
> (z.B. für MongoDB Atlas: `mongodb+srv://user:pass@cluster.mongodb.net/reiseplaner`).

## Installation & Start

```bash
# 1. MongoDB-Container starten (Docker Desktop muss laufen)
docker start reiseplaner-mongo   # oder: docker run ... (siehe oben)

# 2. Backend
cd apps/backend
npm install
npm run start:dev                # startet auf Port 5000

# 3. Frontend
cd apps/frontend
npm install
npm run dev                      # startet auf Port 5173
```

Die App ist dann erreichbar unter `http://localhost:5173`.

## API-Endpunkte

| Methode | Pfad                            | Beschreibung                |
|---------|---------------------------------|-----------------------------|
| POST    | /api/auth/register              | Benutzer registrieren       |
| POST    | /api/auth/login                 | Benutzer anmelden           |
| GET     | /api/auth/me                    | Aktuellen Benutzer abrufen  |
| GET     | /api/trips                      | Alle eigenen Reisen         |
| POST    | /api/trips                      | Neue Reise erstellen        |
| GET     | /api/trips/:id                  | Reise-Detail mit Timeline   |
| PUT     | /api/trips/:id                  | Reise aktualisieren         |
| DELETE  | /api/trips/:id                  | Reise löschen               |
| GET     | /api/trips/:tripId/items        | Bausteine einer Reise       |
| POST    | /api/trips/:tripId/items        | Baustein hinzufügen         |
| PUT     | /api/trips/:tripId/items/:id    | Baustein aktualisieren      |
| DELETE  | /api/trips/:tripId/items/:id    | Baustein löschen            |
| POST    | /api/trips/:id/members          | Teilnehmer einladen         |
| DELETE  | /api/trips/:id/members/:userId  | Teilnehmer entfernen        |

## Features (MVP)

- Registrierung & Login (JWT, bcrypt)
- Reisen erstellen, anzeigen, bearbeiten, löschen
- Reisebausteine: Flug, Unterkunft, Aktivität, Restaurant, Notiz
- Chronologische Timeline-Ansicht nach Tagen
- Typspezifische Detailfelder (Flugnummer, Adresse, Check-In/Out etc.)
- Kosten pro Baustein, Tageskosten & Gesamtkosten
- Kollaboration: Teilnehmer per E-Mail einladen (Owner/Member)
- Zugriffsschutz: Owner-only für Bearbeiten/Löschen von Reisen
- Responsive Design
- Vollständig typisiert (TypeScript durchgängig)