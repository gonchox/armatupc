package pe.armatupc.backend.scraper.buildcores.dto;

import lombok.Data;

import java.util.List;

@Data
public class BuildCoresMotherboardData {

    private String opendb_id;

    private Memory memory;

    private StorageDevices storage_devices;

    private Metadata metadata;

    private String socket;

    private String form_factor;

    private String chipset;

    private List<PcieSlot> pcie_slots;

    private List<M2Slot> m2_slots;

    private List<OnboardEthernet> onboard_ethernet;

    private String wireless_networking;

    private GeneralProductInformation general_product_information;

    private Identifiers identifiers;

    @Data
    public static class Memory {
        private Integer max;
        private String ram_type;
        private Integer slots;
    }

    @Data
    public static class StorageDevices {
        private Integer sata_6_gb_s;
        private Integer sata_3_gb_s;
        private Integer u2;
    }

    @Data
    public static class Metadata {
        private String name;
        private String manufacturer;
        private List<String> part_numbers;
        private String series;
        private String variant;
        private String manufacturer_color;
    }

    @Data
    public static class PcieSlot {
        private String gen;
        private Integer quantity;
        private Integer lanes;
    }

    @Data
    public static class M2Slot {
        private String size;
        private String key;
        private String interface_;
    }

    @Data
    public static class OnboardEthernet {
        private String speed;
        private String controller;
    }

    @Data
    public static class GeneralProductInformation {
        private String manufacturer_url;
    }

    @Data
    public static class Identifiers {

        private Integer version;

        private List<Identifier> identifiers;
    }

    @Data
    public static class Identifier {

        private String type;

        private String value;

        private String region;
    }
}