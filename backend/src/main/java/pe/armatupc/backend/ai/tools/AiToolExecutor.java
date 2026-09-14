package pe.armatupc.backend.ai.tools;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.openai.models.responses.ResponseFunctionToolCall;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
@RequiredArgsConstructor
public class AiToolExecutor {

    private final SearchProductsTool searchProductsTool;
    private final GetProductPricesTool getProductPricesTool;
    private final CheckCompatibilityTool checkCompatibilityTool;
    private final ObjectMapper objectMapper;

    public String execute(ResponseFunctionToolCall functionCall) {

        try {

            switch (functionCall.name()) {

                case "search_products":

                    System.out.println(
                            ">>> EJECUTANDO search_products");

                    System.out.println(
                            ">>> ARGUMENTOS RAW: "
                                    + functionCall.arguments());

                    SearchProductsArguments searchArguments = objectMapper.readValue(
                            functionCall.arguments(),
                            SearchProductsArguments.class);

                    System.out.println(
                            ">>> QUERY: "
                                    + searchArguments.query());

                    System.out.println(
                            ">>> MIN PRICE: "
                                    + searchArguments.minPrice());

                    System.out.println(
                            ">>> MAX PRICE: "
                                    + searchArguments.maxPrice());

                    System.out.println(
                            ">>> AVAILABLE: "
                                    + searchArguments.available());

                    var products = searchProductsTool.search(
                            searchArguments.query(),
                            searchArguments.minPrice(),
                            searchArguments.maxPrice(),
                            searchArguments.available());

                    System.out.println(
                            ">>> PRODUCTOS ENCONTRADOS: "
                                    + products.size());

                    return objectMapper.writeValueAsString(products);

                case "get_product_prices":

                    System.out.println(
                            ">>> EJECUTANDO get_product_prices");

                    System.out.println(
                            ">>> ARGUMENTOS RAW: "
                                    + functionCall.arguments());

                    GetProductPricesArguments priceArguments = objectMapper.readValue(
                            functionCall.arguments(),
                            GetProductPricesArguments.class);

                    System.out.println(
                            ">>> PRODUCT IDS RECIBIDOS: "
                                    + priceArguments.productIds());

                    var prices = getProductPricesTool.getPrices(
                            priceArguments.productIds());

                    System.out.println(
                            ">>> LISTINGS/PRECIOS ENCONTRADOS: "
                                    + prices.size());

                    String pricesJson = objectMapper.writeValueAsString(prices);

                    System.out.println(
                            ">>> JSON DE PRECIOS GENERADO:");

                    System.out.println(pricesJson);

                    return pricesJson;

                case "check_compatibility":

                    System.out.println(
                            ">>> EJECUTANDO check_compatibility");

                    System.out.println(
                            ">>> ARGUMENTOS RAW: "
                                    + functionCall.arguments());

                    CheckCompatibilityArguments compatibilityArguments = objectMapper.readValue(
                            functionCall.arguments(),
                            CheckCompatibilityArguments.class);

                    System.out.println(
                            ">>> CPU ID: "
                                    + compatibilityArguments.cpuProductId());

                    System.out.println(
                            ">>> MOTHERBOARD ID: "
                                    + compatibilityArguments.motherboardProductId());

                    System.out.println(
                            ">>> COOLER ID: "
                                    + compatibilityArguments.coolerProductId());

                    System.out.println(
                            ">>> MEMORY IDS: "
                                    + compatibilityArguments.memoryProductIds());

                    System.out.println(
                            ">>> STORAGE IDS: "
                                    + compatibilityArguments.storageProductIds());

                    System.out.println(
                            ">>> GPU IDS: "
                                    + compatibilityArguments.gpuProductIds());

                    System.out.println(
                            ">>> CASE ID: "
                                    + compatibilityArguments.caseProductId());

                    System.out.println(
                            ">>> PSU ID: "
                                    + compatibilityArguments.psuProductId());

                    var compatibilityResult = checkCompatibilityTool.check(
                            compatibilityArguments.cpuProductId(),
                            compatibilityArguments.motherboardProductId(),
                            compatibilityArguments.coolerProductId(),
                            compatibilityArguments.memoryProductIds(),
                            compatibilityArguments.storageProductIds(),
                            compatibilityArguments.gpuProductIds(),
                            compatibilityArguments.caseProductId(),
                            compatibilityArguments.psuProductId());

                    String compatibilityJson = objectMapper.writeValueAsString(
                            compatibilityResult);

                    System.out.println(
                            ">>> RESULTADO COMPATIBILIDAD:");

                    System.out.println(compatibilityJson);

                    return compatibilityJson;

                default:

                    throw new IllegalArgumentException(
                            "Unknown tool: "
                                    + functionCall.name());
            }

        } catch (JsonProcessingException e) {

            System.err.println(
                    ">>> ERROR PROCESANDO ARGUMENTOS DE TOOL");

            System.err.println(
                    ">>> TOOL: "
                            + functionCall.name());

            System.err.println(
                    ">>> ARGUMENTOS: "
                            + functionCall.arguments());

            e.printStackTrace();

            throw new IllegalArgumentException(
                    "Error processing tool arguments/result",
                    e);
        }
    }

    private record SearchProductsArguments(
            String query,
            Double minPrice,
            Double maxPrice,
            Boolean available) {
    }

    private record GetProductPricesArguments(
            List<Long> productIds) {
    }

    private record CheckCompatibilityArguments(
            Long cpuProductId,
            Long motherboardProductId,
            Long coolerProductId,
            List<Long> memoryProductIds,
            List<Long> storageProductIds,
            List<Long> gpuProductIds,
            Long caseProductId,
            Long psuProductId) {
    }
}