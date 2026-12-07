# Laravel Go Blog Tutorial

Follow along with the blog built live on Tilly The Coder's YouTube channel. This tutorial covers setting up Laravel for Go, running database migrations, defining the `Post` model, and wiring `GET /posts/create` to an Inertia React page. The create form is included, but saving posts is not wired up in this snapshot.

## Run locally

You'll need Go 1.27 or later, PostgreSQL, and Node.js 22.18+ (22.x), 24.11+ (24.x), or 26+.

```sh
cp .env.example .env
npm install
go run . key:generate
```

Create a PostgreSQL database named `laravel` and set `DATABASE_URL` in `.env` to match your local database credentials. Then run:

```sh
go run . migrate
npm run dev
```

Open [http://localhost:8000/posts/create](http://localhost:8000/posts/create). The dev script starts the Go server and queue worker with Air, plus the Vite server.

To run without the queue worker, start `npm run dev:vite` in one terminal and `go run .` in another. Use `air` in place of `go run .` if you have Air installed and want the Go server to reload on changes.

## License

[MIT](LICENSE.md)
