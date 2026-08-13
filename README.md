# SmartFinance — Personal Finance & Investment Manager

A Core Java `HttpServer` + JDBC + MySQL and React + Tailwind MVP. There are no Servlets, Spring, ORM, Docker, or price APIs. Monetary calculations are done with `BigDecimal` on the backend. Market prices are entered manually.

## Requirements

- Java 17+, Maven 3.9+, MySQL 8+, Node 20+, and (optionally) Ollama.

## Start it

1. Create the database and sample user:

```powershell
mysql -u root -p < database/schema.sql
```

2. Set the backend environment variables for the terminal session:

```powershell
$env:DB_URL='jdbc:mysql://localhost:3306/personal_finance?useSSL=false&serverTimezone=UTC'
$env:DB_USER='root'
$env:DB_PASSWORD='your_password'
$env:OLLAMA_URL='http://localhost:11434'
$env:OLLAMA_MODEL='llama3'
cd backend
mvn clean compile exec:java
```

The Core Java backend starts directly, with no Tomcat required. Its API is at `http://localhost:8080/api`.

3. In another terminal, start Llama 3 (optional; Insights shows a useful status message if Ollama is off):

```powershell
ollama serve
ollama pull llama3
```

4. Start the UI:

```powershell
cd frontend
npm install
npm run dev
```

Open the Vite address, normally `http://localhost:5173`. Register a new account, then add transactions and investments. To run MySQL as a Windows service when installed that way: `net start MySQL80`.

## API

`POST /auth/register`, `POST /auth/login`, `POST /auth/logout`, `GET|PUT /profile`.

For `income`, `expenses`, `budgets`, `investments/sip`, `investments/mutual-funds`, and `investments/stocks`: `GET /{resource}`, `POST /{resource}`, `PUT /{resource}/{id}`, `DELETE /{resource}/{id}`. Dashboard routes: `GET /dashboard`, `/dashboard/portfolio`, `/dashboard/insights`.

All protected routes use the browser session cookie. JSON responses use `{ data }` or `{ error }`.
