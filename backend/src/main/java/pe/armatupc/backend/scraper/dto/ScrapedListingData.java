package pe.armatupc.backend.scraper.dto;

import lombok.Builder;

import pe.armatupc.backend.common.enums.Currency;
import pe.armatupc.backend.common.enums.ScrapeResult;
import java.time.LocalDateTime;

import java.math.BigDecimal;

@Builder
public record ScrapedListingData(

                BigDecimal price,

                Currency currency,

                Integer stock,

                Boolean available,

                ScrapeResult result,

                LocalDateTime scrapedAt,

                String message

) {
}