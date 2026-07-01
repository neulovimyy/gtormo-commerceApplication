package com.gtormo.commerceapp;

import com.gtormo.commerceapp.config.AsyncSyncConfiguration;
import com.gtormo.commerceapp.config.DatabaseTestcontainer;
import com.gtormo.commerceapp.config.ElasticsearchTestConfiguration;
import com.gtormo.commerceapp.config.ElasticsearchTestContainer;
import com.gtormo.commerceapp.config.JacksonConfiguration;
import java.lang.annotation.ElementType;
import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;
import java.lang.annotation.Target;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.testcontainers.context.ImportTestcontainers;

/**
 * Base composite annotation for integration tests.
 */
@Target(ElementType.TYPE)
@Retention(RetentionPolicy.RUNTIME)
@SpringBootTest(
    classes = {
        CommerceApplicationApp.class,
        JacksonConfiguration.class,
        AsyncSyncConfiguration.class,
        com.gtormo.commerceapp.config.JacksonHibernateConfiguration.class,
        ElasticsearchTestConfiguration.class,
    }
)
@ImportTestcontainers({ DatabaseTestcontainer.class, ElasticsearchTestContainer.class })
public @interface IntegrationTest {}
