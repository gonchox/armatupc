package pe.armatupc.backend.scraper.buildcores.mapper;

import org.springframework.stereotype.Component;

import pe.armatupc.backend.scraper.buildcores.dto.BuildCoresMotherboardData;

import java.util.Comparator;
import java.util.LinkedHashMap;
import java.util.Map;

@Component
public class BuildCoresMotherboardMapper {

    public Map<String, Object> toSpecifications(
            BuildCoresMotherboardData data) {

        Map<String, Object> specs = new LinkedHashMap<>();

        specs.put(
                "wifi",
                extractWifi(data));

        specs.put(
                "socket",
                normalizeSocket(data.getSocket()));

        specs.put(
                "chipset",
                normalizeChipset(data.getChipset()));

        specs.put(
                "m2Slots",
                extractM2Slots(data));

        specs.put(
                "maxMemory",
                extractMaxMemory(data));

        specs.put(
                "sataPorts",
                extractSataPorts(data));

        specs.put(
                "formFactor",
                normalizeFormFactor(data.getForm_factor()));

        specs.put(
                "memoryType",
                extractMemoryType(data));

        specs.put(
                "memorySlots",
                extractMemorySlots(data));

        specs.put(
                "pcieVersion",
                extractPcieVersion(data));

        return specs;
    }

    // =========================================================
    // WIFI
    // =========================================================

    private Boolean extractWifi(
            BuildCoresMotherboardData data) {

        if (data.getWireless_networking() != null
                && !data.getWireless_networking().isBlank()) {

            String wireless = data.getWireless_networking()
                    .trim()
                    .toLowerCase();

            if (!wireless.equals("none")
                    && !wireless.equals("no")
                    && !wireless.equals("false")
                    && !wireless.equals("n/a")
                    && !wireless.equals("na")) {

                return true;
            }
        }

        /*
         * Fallback:
         * algunos productos pueden tener WIFI únicamente
         * en el nombre.
         */
        if (data.getMetadata() != null
                && data.getMetadata().getName() != null) {

            String name = data.getMetadata()
                    .getName()
                    .toLowerCase();

            if (name.contains("wifi")
                    || name.contains("wi-fi")) {

                return true;
            }
        }

        return false;
    }

    // =========================================================
    // M.2
    // =========================================================

    private Integer extractM2Slots(
            BuildCoresMotherboardData data) {

        if (data.getM2_slots() == null
                || data.getM2_slots().isEmpty()) {

            return null;
        }

        return data.getM2_slots().size();
    }

    // =========================================================
    // MAX MEMORY
    // =========================================================

    private String extractMaxMemory(
            BuildCoresMotherboardData data) {

        if (data.getMemory() == null
                || data.getMemory().getMax() == null) {

            return null;
        }

        return data.getMemory().getMax() + "GB";
    }

    // =========================================================
    // SATA
    // =========================================================

    private Integer extractSataPorts(
            BuildCoresMotherboardData data) {

        if (data.getStorage_devices() == null) {
            return null;
        }

        Integer sata6 = data.getStorage_devices()
                .getSata_6_gb_s();

        Integer sata3 = data.getStorage_devices()
                .getSata_3_gb_s();

        if (sata6 == null && sata3 == null) {
            return null;
        }

        return (sata6 != null ? sata6 : 0)
                + (sata3 != null ? sata3 : 0);
    }

    // =========================================================
    // MEMORY TYPE
    // =========================================================

    private String extractMemoryType(
            BuildCoresMotherboardData data) {

        if (data.getMemory() == null
                || data.getMemory().getRam_type() == null) {

            return null;
        }

        String value = data.getMemory()
                .getRam_type()
                .trim()
                .toUpperCase();

        if (value.contains("DDR5")) {
            return "DDR5";
        }

        if (value.contains("DDR4")) {
            return "DDR4";
        }

        if (value.contains("DDR3")) {
            return "DDR3";
        }

        if (value.contains("DDR2")) {
            return "DDR2";
        }

        return data.getMemory()
                .getRam_type()
                .trim();
    }

    // =========================================================
    // MEMORY SLOTS
    // =========================================================

    private Integer extractMemorySlots(
            BuildCoresMotherboardData data) {

        if (data.getMemory() == null) {
            return null;
        }

        return data.getMemory().getSlots();
    }

    // =========================================================
    // PCIe VERSION
    // =========================================================

    private String extractPcieVersion(
            BuildCoresMotherboardData data) {

        if (data.getPcie_slots() == null
                || data.getPcie_slots().isEmpty()) {

            return null;
        }

        return data.getPcie_slots()
                .stream()
                .filter(slot -> slot.getGen() != null
                        && !slot.getGen().isBlank())
                .map(slot -> {
                    try {
                        return Double.parseDouble(
                                slot.getGen()
                                        .replace(",", ".")
                                        .replace("PCIe", "")
                                        .trim());
                    } catch (NumberFormatException e) {
                        return null;
                    }
                })
                .filter(version -> version != null)
                .max(Comparator.naturalOrder())
                .map(version -> {
                    if (version % 1 == 0) {
                        return "PCIe " + version.intValue();
                    }

                    return "PCIe " + version;
                })
                .orElse(null);
    }

    // =========================================================
    // SOCKET
    // =========================================================

    private String normalizeSocket(
            String socket) {

        if (socket == null
                || socket.isBlank()) {

            return null;
        }

        return socket
                .trim()
                .replaceAll("\\s+", "");
    }

    // =========================================================
    // CHIPSET
    // =========================================================

    private String normalizeChipset(
            String chipset) {

        if (chipset == null
                || chipset.isBlank()) {

            return null;
        }

        return chipset.trim();
    }

    // =========================================================
    // FORM FACTOR
    // =========================================================

    private String normalizeFormFactor(
            String formFactor) {

        if (formFactor == null
                || formFactor.isBlank()) {

            return null;
        }

        String normalized = formFactor
                .trim()
                .toLowerCase()
                .replace("-", " ")
                .replace("_", " ");

        return switch (normalized) {

            case "micro atx",
                    "microatx" ->
                "Micro-ATX";

            case "mini itx",
                    "miniitx" ->
                "Mini-ITX";

            case "extended atx",
                    "extendedatx",
                    "e atx",
                    "eatx" ->
                "Extended ATX";

            case "atx" ->
                "ATX";

            case "mini dtx",
                    "minidtx" ->
                "Mini-DTX";

            case "dtx" ->
                "DTX";

            default ->
                formFactor.trim();
        };
    }
}