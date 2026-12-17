package com.aryanmouli.fixfirst;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import java.util.List;
import java.util.Map;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

/**
 * POST /api/coach: plain words home repair coach.
 * Calls Gemini (gemini-3.5-flash-lite) server side when GEMINI_API_KEY
 * is set; otherwise returns a clearly labelled demo answer.
 * Copyright (c) 2026 Aryanmouli Cherupalli. MIT License.
 */
@RestController
@CrossOrigin(origins = "*")
public class CoachController {

    public record CoachRequest(
            @NotBlank @Size(max = 32) String kind,
            @Size(max = 64) String problemId,
            @Size(max = 2000) String note) {}

    public record CoachResponse(String message, List<String> tips, String source) {}

    private final GeminiCoach gemini;

    public CoachController(GeminiCoach gemini) {
        this.gemini = gemini;
    }

    @GetMapping("/api/health")
    public Map<String, String> health() {
        return Map.of("status", "ok", "app", "FixFirst", "coach", gemini.live() ? "live" : "demo");
    }

    @PostMapping("/api/coach")
    public ResponseEntity<CoachResponse> coach(@Valid @RequestBody CoachRequest req) {
        String kind = req.kind() == null ? "summary" : req.kind().trim().toLowerCase();
        if (!kind.equals("landlord") && !kind.equals("pro") && !kind.equals("summary")) {
            return ResponseEntity.badRequest()
                    .body(new CoachResponse("kind must be landlord, pro or summary.", List.of(), "demo"));
        }
        String problem = req.problemId() == null ? "other" : req.problemId().trim();
        String note = req.note() == null ? "" : req.note().trim();
        return ResponseEntity.ok(gemini.answer(kind, problem, note));
    }
}
