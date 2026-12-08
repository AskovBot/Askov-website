package com.askov;

import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.io.OutputStream;
import java.net.ServerSocket;
import java.net.Socket;
import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.util.Arrays;
import java.util.List;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

/**
 * Askov API server.
 *
 * <p>A small, dependency-free HTTP server that exposes the same status and
 * capability data shown on the Askov website. It is the backend companion
 * of the static site: the site renders the content, this service serves it
 * as JSON for integrations and health checks.
 *
 * <p>Endpoints:
 *
 * <ul>
 *   <li>GET / — plain-text welcome message</li>
 *   <li>GET /api/status — service status and uptime</li>
 *   <li>GET /api/capabilities — the capabilities listed on the website</li>
 * </ul>
 *
 * <p>Build and run (requires a JDK, 8 or newer):
 *
 * <pre>
 *   javac -d out $(find src -name "*.java")
 *   java -cp out com.askov.AskovServer [port]
 * </pre>
 *
 * <p>The port defaults to 8080 and can also be set with the ASKOV_PORT
 * environment variable.
 */
public final class AskovServer {

    private static final String VERSION = "0.1.0";
    private static final Instant STARTED_AT = Instant.now();

    private static final List<String[]> CAPABILITIES = Arrays.asList(
            new String[]{"Write code", "Askov writes production-ready code for your repository, in the style and conventions your project already uses."},
            new String[]{"Build APIs", "From endpoints to integrations, Askov designs and implements APIs that fit your stack and your data model."},
            new String[]{"Work in your repository", "Askov works directly where your code lives. Add it as a contributor and it takes part in your project's workflow."},
            new String[]{"And much more", "Code and APIs are only the start. Askov adapts to the needs of each repository it joins."}
    );

    private AskovServer() {
    }

    public static void main(String[] args) throws IOException {
        int port = resolvePort(args);
        ExecutorService pool = Executors.newCachedThreadPool();
        try (ServerSocket server = new ServerSocket(port)) {
            System.out.println("Askov API listening on http://localhost:" + port);
            System.out.println("Endpoints: /  /api/status  /api/capabilities");
            while (true) {
                Socket socket = server.accept();
                pool.execute(() -> handle(socket));
            }
        }
    }

    private static int resolvePort(String[] args) {
        if (args.length > 0) {
            try {
                return Integer.parseInt(args[0]);
            } catch (NumberFormatException ignored) {
                System.err.println("Invalid port argument, using default.");
            }
        }
        String envPort = System.getenv("ASKOV_PORT");
        if (envPort != null && !envPort.isEmpty()) {
            try {
                return Integer.parseInt(envPort);
            } catch (NumberFormatException ignored) {
                System.err.println("Invalid ASKOV_PORT value, using default.");
            }
        }
        return 8080;
    }

    private static void handle(Socket socket) {
        try (Socket s = socket;
             BufferedReader in = new BufferedReader(
                     new InputStreamReader(s.getInputStream(), StandardCharsets.UTF_8));
             OutputStream out = s.getOutputStream()) {

            String requestLine = in.readLine();
            if (requestLine == null || requestLine.isEmpty()) {
                return;
            }

            String line;
            while ((line = in.readLine()) != null && !line.isEmpty()) {
                // Headers are not needed for these endpoints.
            }

            String[] parts = requestLine.split(" ");
            if (parts.length < 2 || !"GET".equals(parts[0])) {
                send(out, 405, "application/json", "{\"error\":\"method not allowed\"}");
                return;
            }

            String path = parts[1].split("\\?")[0];
            switch (path) {
                case "/":
                    send(out, 200, "text/plain; charset=utf-8",
                            "Askov API — your future favorite bot on GitHub.\n");
                    break;
                case "/api/status":
                    send(out, 200, "application/json", statusJson());
                    break;
                case "/api/capabilities":
                    send(out, 200, "application/json", capabilitiesJson());
                    break;
                default:
                    send(out, 404, "application/json", "{\"error\":\"not found\"}");
                    break;
            }
        } catch (IOException e) {
            System.err.println("Request failed: " + e.getMessage());
        }
    }

    private static String statusJson() {
        long uptimeSeconds = Instant.now().getEpochSecond() - STARTED_AT.getEpochSecond();
        return "{"
                + "\"status\":\"ok\","
                + "\"service\":\"askov\","
                + "\"version\":" + jsonString(VERSION) + ","
                + "\"uptimeSeconds\":" + uptimeSeconds
                + "}";
    }

    private static String capabilitiesJson() {
        StringBuilder sb = new StringBuilder();
        sb.append("{\"capabilities\":[");
        for (int i = 0; i < CAPABILITIES.size(); i++) {
            String[] cap = CAPABILITIES.get(i);
            if (i > 0) {
                sb.append(",");
            }
            sb.append("{\"title\":").append(jsonString(cap[0]));
            sb.append(",\"description\":").append(jsonString(cap[1]));
            sb.append("}");
        }
        sb.append("]}");
        return sb.toString();
    }

    private static String jsonString(String value) {
        String escaped = value
                .replace("\\", "\\\\")
                .replace("\"", "\\\"")
                .replace("\n", "\\n")
                .replace("\r", "\\r")
                .replace("\t", "\\t");
        return "\"" + escaped + "\"";
    }

    private static void send(OutputStream out, int status, String contentType, String body)
            throws IOException {
        byte[] bytes = body.getBytes(StandardCharsets.UTF_8);
        String reason = status == 200 ? "OK"
                : status == 404 ? "Not Found"
                : status == 405 ? "Method Not Allowed"
                : "Error";
        String headers = "HTTP/1.1 " + status + " " + reason + "\r\n"
                + "Content-Type: " + contentType + "\r\n"
                + "Content-Length: " + bytes.length + "\r\n"
                + "Connection: close\r\n"
                + "\r\n";
        out.write(headers.getBytes(StandardCharsets.US_ASCII));
        out.write(bytes);
        out.flush();
    }
}
