package com.aryanmouli.fixfirst;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import org.junit.jupiter.api.Test;
import org.springframework.http.HttpStatus;

/** Copyright (c) 2026 Aryanmouli Cherupalli. MIT License. */
class CoachControllerTest {

    private final CoachController controller = new CoachController(new GeminiCoach(""));

    @Test
    void demoFallbackWithoutKey() {
        var res = controller.coach(new CoachController.CoachRequest("summary", "leak", "drip under sink"));
        assertEquals(HttpStatus.OK, res.getStatusCode());
        assertEquals("demo", res.getBody().source());
        assertTrue(res.getBody().message().contains("leak"));
    }

    @Test
    void landlordDraftMentionsPhotos() {
        var res = controller.coach(new CoachController.CoachRequest("landlord", "no-heat", ""));
        assertTrue(res.getBody().message().contains("photos"));
    }

    @Test
    void invalidKindRejected() {
        var res = controller.coach(new CoachController.CoachRequest("bogus", "leak", ""));
        assertEquals(HttpStatus.BAD_REQUEST, res.getStatusCode());
    }

    @Test
    void healthReportsDemoWithoutKey() {
        assertEquals("demo", controller.health().get("coach"));
        assertEquals("ok", controller.health().get("status"));
    }

    @Test
    void promptCarriesDisclaimer() {
        String p = new GeminiCoach("").prompt("summary", "breaker", "trips at night");
        assertTrue(p.contains("licensed professional"));
        assertTrue(p.contains("breaker"));
    }
}
