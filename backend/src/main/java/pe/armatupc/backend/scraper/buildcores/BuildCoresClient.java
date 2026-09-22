package pe.armatupc.backend.scraper.buildcores;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;

import java.util.ArrayList;
import java.util.List;

@Component
@RequiredArgsConstructor
public class BuildCoresClient {

    private static final String GITHUB_API = "https://api.github.com/repos/buildcores/buildcores-open-db";

    private final ObjectMapper objectMapper;

    private final RestClient restClient = RestClient.builder()
            .baseUrl(GITHUB_API)
            .defaultHeader(
                    HttpHeaders.ACCEPT,
                    "application/vnd.github+json")
            .defaultHeader(
                    HttpHeaders.USER_AGENT,
                    "ArmaTuPC")
            .build();

    /**
     * Obtiene todos los archivos JSON de una categoría
     * directamente desde el repositorio de BuildCores.
     *
     * Ejemplo:
     * open-db/Motherboard
     */
    public List<JsonNode> getCategoryFiles(String category) {

        String response = restClient.get()
                .uri("/contents/open-db/{category}", category)
                .retrieve()
                .body(String.class);

        try {

            JsonNode root = objectMapper.readTree(response);

            if (!root.isArray()) {
                throw new IllegalStateException(
                        "GitHub no devolvió una lista de archivos para la categoría: "
                                + category);
            }

            List<JsonNode> files = new ArrayList<>();

            for (JsonNode node : root) {

                /*
                 * Solo nos interesan archivos .json.
                 */
                if (!"file".equals(node.path("type").asText())) {
                    continue;
                }

                String name = node.path("name").asText();

                if (!name.toLowerCase().endsWith(".json")) {
                    continue;
                }

                files.add(node);
            }

            return files;

        } catch (Exception e) {

            throw new IllegalStateException(
                    "Error procesando respuesta de GitHub para "
                            + category,
                    e);
        }
    }

    /**
     * Descarga el JSON real de BuildCores utilizando
     * el download_url proporcionado por GitHub.
     */
    public JsonNode downloadJson(String downloadUrl) {

        try {

            String response = RestClient.builder()
                    .defaultHeader(
                            HttpHeaders.USER_AGENT,
                            "ArmaTuPC")
                    .build()
                    .get()
                    .uri(downloadUrl)
                    .retrieve()
                    .body(String.class);

            if (response == null || response.isBlank()) {

                throw new IllegalStateException(
                        "GitHub devolvió un JSON vacío");
            }

            return objectMapper.readTree(response);

        } catch (Exception e) {

            throw new IllegalStateException(
                    "Error descargando JSON de BuildCores: "
                            + downloadUrl,
                    e);
        }
    }
}