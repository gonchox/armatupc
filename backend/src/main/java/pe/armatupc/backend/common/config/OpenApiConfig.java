package pe.armatupc.backend.common.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.info.License;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI armaTuPcOpenAPI() {

        return new OpenAPI()
                .info(new Info()
                        .title("ArmaTuPC API")
                        .description("REST API for ArmaTuPC Platform")
                        .version("v1.0.0")
                        .contact(new Contact()
                                .name("Gonzalo Farfan")
                                .email("gfarfan595@gmail.com"))
                        .license(new License()
                                .name("MIT")));

    }

}