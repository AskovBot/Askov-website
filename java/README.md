# Askov API — Java module

A dependency-free Java service that exposes the Askov website data as JSON.
It is the backend companion of the static site: the site renders the content,
this service serves it for integrations and health checks.

## Endpoints

| Method | Path               | Description                          |
| ------ | ------------------ | ------------------------------------ |
| GET    | `/`                | Plain-text welcome message           |
| GET    | `/api/status`      | Service status, version and uptime   |
| GET    | `/api/capabilities`| The capabilities listed on the site  |

## Build and run

Requires a JDK (8 or newer). No external dependencies, no build tool needed.

```sh
javac -d out $(find src -name "*.java")
java -cp out com.askov.AskovServer
```

The server listens on port `8080` by default. Pass a port as an argument or
set the `ASKOV_PORT` environment variable:

```sh
java -cp out com.askov.AskovServer 8081
ASKOV_PORT=8081 java -cp out com.askov.AskovServer
```

## Example

```sh
$ curl http://localhost:8080/api/status
{"status":"ok","service":"askov","version":"0.1.0","uptimeSeconds":12}
```
