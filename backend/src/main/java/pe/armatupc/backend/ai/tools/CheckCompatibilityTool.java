package pe.armatupc.backend.ai.tools;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import pe.armatupc.backend.compatibility.dto.request.CompatibilityBuildRequest;
import pe.armatupc.backend.compatibility.dto.response.CompatibilityResult;
import pe.armatupc.backend.compatibility.service.CompatibilityService;

import java.util.List;

@Component
@RequiredArgsConstructor
public class CheckCompatibilityTool {

    private final CompatibilityService compatibilityService;

    public CompatibilityResult check(
            Long cpuProductId,
            Long motherboardProductId,
            Long coolerProductId,
            List<Long> memoryProductIds,
            List<Long> storageProductIds,
            List<Long> gpuProductIds,
            Long caseProductId,
            Long psuProductId) {

        CompatibilityBuildRequest request = CompatibilityBuildRequest.builder()
                .cpuProductId(cpuProductId)
                .motherboardProductId(motherboardProductId)
                .coolerProductId(coolerProductId)
                .memoryProductIds(memoryProductIds)
                .storageProductIds(storageProductIds)
                .gpuProductIds(gpuProductIds)
                .caseProductId(caseProductId)
                .psuProductId(psuProductId)
                .build();

        return compatibilityService.checkBuild(request);
    }
}