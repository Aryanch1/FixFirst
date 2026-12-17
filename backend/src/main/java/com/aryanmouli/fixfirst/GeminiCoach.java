package com.aryanmouli.fixfirst;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;
import java.util.List;
import java.util.Map;
import org.springframework.stereotype.Service;

/**
 * Gemini caller for the FixFirst coach. The key comes only from the
 * GEMINI_API_KEY environment variable and never leaves the server.
 * Without a key, or on any upstream failure, a labelled demo answer
 * is returned so the app always works.
 * Copyright (c) 2026 Aryanmouli Cherupalli. MIT License.
 */
@Service
public class GeminiCoach {

    static final String MODEL = "gemini-3.5-flash-lite";
    static final String BASE = "https://generativelanguage.googleapis.com/v1beta/openai/";
    static final String DISCLAIMER =
            "General guidance only, not a substitute for a licensed professional. "
            + "Gas smell, sparking, smoke or flooding you cannot stop: leave and call emergency services or your utility first.";

    private final String apiKey;
    private final ObjectMapper mapper = new ObjectMapper();
    private final HttpClient http = HttpClient.newBuilder().connectTimeout(Duration.ofSeconds(10)).build();

    public GeminiCoach() {
        String k = System.getenv("GEMINI_API_KEY");
        this.apiKey = k == null ? "" : k.trim();
    }

    GeminiCoach(String apiKey) {
        this.apiKey = apiKey == null ? "" : apiKey.trim();
    }

    public boolean live() {
        return !apiKey.isEmpty();
    }

    public CoachController.CoachResponse answer(String kind, String problemId, String note) {
        if (live()) {
            try {
                String text = callGemini(kind, problemId, note);
                if (text != null && !text.isBlank()) {
                    return new CoachController.CoachResponse(text.trim(), List.of(DISCLAIMER), "live");
                }
            } catch (Exception ignored) {
                // Fall through to the labelled demo answer.
            }
        }
        return demo(kind, problemId, note);
    }

    String prompt(String kind, String problemId, String note) {
        String task = switch (kind) {
            case "landlord" -> "Draft a polite, clear message to a landlord about this home problem, with urgency and safe steps already taken.";
            case "pro" -> "Draft a short brief for a tradesperson: problem, urgency, what was already tried, and ask for a quote before work.";
            default -> "Explain this home problem in plain words: urgency, safe first steps, what not to touch, rough cost estimate labelled estimate, and when to call a pro.";
        };
        return "You are the FixFirst home repair triage coach for renters and homeowners. " + task
                + " Problem id: " + problemId + ". Details: " + (note.isBlank() ? "none given" : note)
                + " Keep it under 180 words, calm and practical. End with: " + DISCLAIMER;
    }

    private String callGemini(String kind, String problemId, String note) throws Exception {
        Map<String, Object> body = Map.of(
                "model", MODEL,
                "messages", List.of(Map.of("role", "user", "content", prompt(kind, problemId, note))));
        HttpRequest req = HttpRequest.newBuilder()
                .uri(URI.create(BASE + "chat/completions"))
                .timeout(Duration.ofSeconds(30))
                .header("Content-Type", "application/json")
                .header("Authorization", "Bearer " + apiKey)
                .POST(HttpRequest.BodyPublishers.ofString(mapper.writeValueAsString(body)))
                .build();
        HttpResponse<String> res = http.send(req, HttpResponse.BodyHandlers.ofString());
        if (res.statusCode() < 200 || res.statusCode() >= 300) return null;
        JsonNode root = mapper.readTree(res.body());
        JsonNode content = root.path("choices").path(0).path("message").path("content");
        return content.isTextual() ? content.asText() : null;
    }

    CoachController.CoachResponse demo(String kind, String problemId, String note) {
        String detail = note.isBlank() ? "" : " Details noted: " + note;
        String message = switch (kind) {
            case "landlord" -> "Hi, I am writing about a home issue (" + problemId + ") that needs attention." + detail
                    + " I have taken the safe first steps and have photos ready. Please let me know when someone can look at it. Thank you.";
            case "pro" -> "Hello, I need help with: " + problemId + "." + detail
                    + " Safe first steps are done. Please quote before starting work.";
            default -> "For " + problemId + ": make the area safe first (water or power off if needed), photograph the problem, "
                    + "and follow the safe first steps in the app." + detail + " " + DISCLAIMER;
        };
        return new CoachController.CoachResponse(message, List.of(DISCLAIMER), "demo");
    }
}
