package pe.armatupc.backend.scraper.buildcores.service;

import pe.armatupc.backend.scraper.buildcores.model.BuildCoresCategory;

public interface BuildCoresImporter {

    int importCategory(BuildCoresCategory category);

    int importMotherboards();
}