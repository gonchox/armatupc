package pe.armatupc.backend.compatibility.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import pe.armatupc.backend.compatibility.dto.request.CompatibilityBuildRequest;
import pe.armatupc.backend.compatibility.dto.response.CompatibilityResult;
import pe.armatupc.backend.compatibility.service.CompatibilityService;

@RestController
@RequestMapping("/api/compatibility")
@RequiredArgsConstructor
public class CompatibilityController {

    private final CompatibilityService compatibilityService;

    @PostMapping("/check")
    public ResponseEntity<CompatibilityResult> check(
            @Valid @RequestBody CompatibilityBuildRequest request) {

        CompatibilityResult result = compatibilityService.checkBuild(request);

        return ResponseEntity.ok(result);
    }
}