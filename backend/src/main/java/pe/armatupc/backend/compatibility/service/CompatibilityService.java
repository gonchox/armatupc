package pe.armatupc.backend.compatibility.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import pe.armatupc.backend.catalog.dto.response.ProductResponse;
import pe.armatupc.backend.catalog.service.ProductService;
import pe.armatupc.backend.compatibility.dto.request.CompatibilityBuildRequest;
import pe.armatupc.backend.compatibility.dto.response.CompatibilityIssue;
import pe.armatupc.backend.compatibility.dto.response.CompatibilityResult;

import java.util.ArrayList;
import java.util.List;

import static pe.armatupc.backend.compatibility.rules.CpuCompatibilityRules.checkCpuMotherboard;
import static pe.armatupc.backend.compatibility.rules.CoolerCompatibilityRules.checkCpuCooler;
import static pe.armatupc.backend.compatibility.rules.CoolerCompatibilityRules.checkCoolerCase;
import static pe.armatupc.backend.compatibility.rules.GpuCompatibilityRules.checkGpuCase;
import static pe.armatupc.backend.compatibility.rules.PsuCompatibilityRules.checkGpuPsuPower;
import static pe.armatupc.backend.compatibility.rules.PsuCompatibilityRules.checkGpuPsuConnector;
import static pe.armatupc.backend.compatibility.rules.PsuCompatibilityRules.checkBuildPsuPower;
import static pe.armatupc.backend.compatibility.rules.PsuCompatibilityRules.checkBuildPsuMargin;
import static pe.armatupc.backend.compatibility.rules.MotherboardCompatibilityRules.checkMotherboardRam;
import static pe.armatupc.backend.compatibility.rules.MotherboardCompatibilityRules.checkMotherboardCase;
import static pe.armatupc.backend.compatibility.rules.MotherboardCompatibilityRules.checkMotherboardStorage;

@Service
@RequiredArgsConstructor
public class CompatibilityService {

    private final ProductService productService;

    public CompatibilityResult checkBuild(CompatibilityBuildRequest request) {

        ProductResponse cpu = getProduct(request.getCpuProductId());
        ProductResponse motherboard = getProduct(request.getMotherboardProductId());
        ProductResponse cooler = getProduct(request.getCoolerProductId());
        ProductResponse pcCase = getProduct(request.getCaseProductId());
        ProductResponse psu = getProduct(request.getPsuProductId());

        List<ProductResponse> memory = getProducts(request.getMemoryProductIds());

        List<ProductResponse> storage = getProducts(request.getStorageProductIds());

        List<ProductResponse> gpus = getProducts(request.getGpuProductIds());

        List<CompatibilityIssue> issues = new ArrayList<>();

        // =========================================================
        // CPU ↔ MOTHERBOARD
        // =========================================================

        CompatibilityIssue cpuMotherboardIssue = checkCpuMotherboard(cpu, motherboard);

        if (cpuMotherboardIssue != null) {
            issues.add(cpuMotherboardIssue);
        }

        // =========================================================
        // CPU ↔ COOLER
        // =========================================================

        CompatibilityIssue cpuCoolerIssue = checkCpuCooler(cpu, cooler);

        if (cpuCoolerIssue != null) {
            issues.add(cpuCoolerIssue);
        }

        // =========================================================
        // COOLER ↔ CASE
        // =========================================================

        CompatibilityIssue coolerCaseIssue = checkCoolerCase(cooler, pcCase);

        if (coolerCaseIssue != null) {
            issues.add(coolerCaseIssue);
        }

        // =========================================================
        // GPU ↔ CASE
        // =========================================================

        for (ProductResponse gpu : gpus) {

            CompatibilityIssue gpuCaseIssue = checkGpuCase(gpu, pcCase);

            if (gpuCaseIssue != null) {
                issues.add(gpuCaseIssue);
            }
        }

        // =========================================================
        // GPU ↔ PSU — POTENCIA RECOMENDADA
        // =========================================================

        CompatibilityIssue gpuPsuPowerIssue = checkGpuPsuPower(gpus, psu);

        if (gpuPsuPowerIssue != null) {
            issues.add(gpuPsuPowerIssue);
        }

        // =========================================================
        // GPU ↔ PSU — CONECTORES
        // =========================================================

        CompatibilityIssue gpuPsuConnectorIssue = checkGpuPsuConnector(gpus, psu);

        if (gpuPsuConnectorIssue != null) {
            issues.add(gpuPsuConnectorIssue);
        }

        // =========================================================
        // BUILD ↔ PSU — POTENCIA TOTAL
        // =========================================================

        CompatibilityIssue buildPsuPowerIssue = checkBuildPsuPower(
                cpu,
                gpus,
                motherboard,
                memory,
                storage,
                cooler,
                pcCase,
                psu);

        if (buildPsuPowerIssue != null) {
            issues.add(buildPsuPowerIssue);
        }

        // =========================================================
        // BUILD ↔ PSU — MARGEN
        // =========================================================

        CompatibilityIssue buildPsuMarginIssue = checkBuildPsuMargin(
                cpu,
                gpus,
                motherboard,
                memory,
                storage,
                cooler,
                pcCase,
                psu);

        if (buildPsuMarginIssue != null) {
            issues.add(buildPsuMarginIssue);
        }

        // =========================================================
        // MOTHERBOARD ↔ RAM
        // =========================================================

        CompatibilityIssue motherboardRamIssue = checkMotherboardRam(motherboard, memory);

        if (motherboardRamIssue != null) {
            issues.add(motherboardRamIssue);
        }

        // =========================================================
        // MOTHERBOARD ↔ CASE
        // =========================================================

        CompatibilityIssue motherboardCaseIssue = checkMotherboardCase(motherboard, pcCase);

        if (motherboardCaseIssue != null) {
            issues.add(motherboardCaseIssue);
        }

        // =========================================================
        // MOTHERBOARD ↔ STORAGE
        // =========================================================

        CompatibilityIssue motherboardStorageIssue = checkMotherboardStorage(motherboard, storage);

        if (motherboardStorageIssue != null) {
            issues.add(motherboardStorageIssue);
        }

        return buildResult(issues);
    }

    private ProductResponse getProduct(Long productId) {
        if (productId == null) {
            return null;
        }

        return productService.findById(productId);
    }

    private List<ProductResponse> getProducts(List<Long> productIds) {
        if (productIds == null || productIds.isEmpty()) {
            return List.of();
        }

        List<ProductResponse> products = new ArrayList<>();

        for (Long productId : productIds) {

            ProductResponse product = getProduct(productId);

            if (product != null) {
                products.add(product);
            }
        }

        return products;
    }

    private CompatibilityResult buildResult(
            List<CompatibilityIssue> issues) {

        List<CompatibilityIssue> errors = issues.stream()
                .filter(issue -> "error".equalsIgnoreCase(issue.getSeverity()))
                .toList();

        List<CompatibilityIssue> warnings = issues.stream()
                .filter(issue -> "warning".equalsIgnoreCase(issue.getSeverity()))
                .toList();

        return CompatibilityResult.builder()
                .compatible(errors.isEmpty())
                .issues(issues)
                .errors(errors)
                .warnings(warnings)
                .build();
    }
}