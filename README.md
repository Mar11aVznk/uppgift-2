# Support System

## Projektbeskrivning

Support System är en webbapplikation för att hantera supportärenden. Systemet är tänkt för företag och deras supportpersonal.

Användare kan skapa och följa supportärenden.

## Tekniker

Projektet använder:

- Next.js
- TypeScript
- PostgreSQL
- Drizzle ORM
- Tailwind CSS
- Docker

## Funktioner

- Skapa och hantera supportärenden.
- Visa ärenden.
- Organisera ärenden efter kategori.
- Hantera ärendestatus.
- Spara information i en PostgreSQL-databas.

## Installation

Klona projektet från GitHub:

```bash
git clone  https://github.com/Mar11aVznk/uppgift-2.git
cd uppgift-2
```

Installera beroenden:

```bash
npm ci
```

Skapa en `.env`-fil från `.env.example` och fyll i rätt databasuppgifter.

## Databas

Starta PostgreSQL med Docker Compose:

```bash
docker compose up -d db
```

Kör databasmigreringarna:

```bash
npx drizzle-kit migrate
```

## Starta applikationen med npm

Bygg applikationen:

```bash
npm run build
```

Starta applikationen:

```bash
npm run start
```

Öppna http://localhost:3000 i webbläsaren.

Datorn behöver en kompatibel version av Node.js och tillgång till en PostgreSQL-databas.

## Starta med Docker

Hela applikationen kan också startas med Docker Compose:

```bash
docker compose up -d --build
```

Stoppa tjänsterna:

```bash
docker compose down
```

Applikationen använder PostgreSQL som databas.