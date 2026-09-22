package pe.armatupc.backend.scraper.buildcores.model;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum BuildCoresCategory {

    MOTHERBOARD(
            "Motherboard",
            "motherboard"),

    CPU(
            "CPU",
            "cpu"),

    GPU(
            "GPU",
            "gpu"),

    MEMORY(
            "Memory",
            "memory"),

    STORAGE(
            "Storage",
            "storage"),

    POWER_SUPPLY(
            "Power Supply",
            "power-supply"),

    CASE(
            "Case",
            "case"),

    CPU_COOLER(
            "CPU Cooler",
            "cpu-cooler");

    private final String displayName;
    private final String directory;
}