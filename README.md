# Rocha - Brazilian Marketplace Integration Platform

## Project Overview

**Rocha** was initially conceived in 2019 as an ambitious software solution designed to receive product publication requests and automatically distribute them across all major marketplaces in Brazil. The project was developed by **Edmar Fagundes** as a solo developer effort, working independently without external assistance.

This project has been discontinued and is now being migrated from a private Bitbucket repository to GitHub for archival and reference purposes.

### Note on Repository Structure

The developer recognizes that in a production environment, each microservice, microfrontend, and infrastructure component should ideally be maintained in separate repositories following microservices best practices. However, as this was a solo development project, the decision was made to consolidate everything into a single repository to accelerate development velocity and reduce the overhead of managing multiple repositories while working alone. This approach sacrificed some architectural best practices in favor of development speed and simplicity for a single developer.

## Architecture Overview

This project implements a **microservices architecture** with cloud-native components, designed to handle marketplace integrations at scale. The system is built using Java Spring Boot microservices, Angular microfrontends, and containerized deployment with Docker.

## Cloud Infrastructure Components

### Service Discovery & Registration
- **rk-eureka-server**: Netflix Eureka server implementation for service discovery and registration. All microservices register themselves with Eureka to enable dynamic service discovery and load balancing.

### API Gateway
- **rk-zuul-server**: Netflix Zuul-based API gateway that acts as the single entry point for all external requests. It handles routing, load balancing, and request distribution to appropriate microservices.

### Configuration Management
- **rk-config-server**: Spring Cloud Config server that centralizes configuration management for all microservices, enabling dynamic configuration updates without service restarts.

## Backend Microservices

### Core Infrastructure
- **rk-master**: Parent POM (Project Object Model) that serves as a shared dependency management module for all other microservices, ensuring consistent versions and configurations.

### Business Services
- **rk-ms-central-usuarios**: User management microservice handling authentication, authorization, and user profile operations.
- **rk-ms-central-vendas**: Sales management microservice responsible for order processing, sales tracking, and revenue management.
- **rk-ms-central-estoque**: Inventory management microservice handling stock levels, product availability, and warehouse operations.
- **rk-ms-central-b2w**: B2W marketplace integration microservice for product synchronization and order management.
- **rk-ms-central-mercadolivre**: MercadoLivre marketplace integration microservice.
- **rk-ms-common**: Shared utilities, models, and common functionality used across multiple microservices.
- **rk-ms-fluxo**: Workflow management microservice for orchestrating business processes and approvals.

## Frontend Architecture

The **front** folder contains three **Angular 9 microfrontends** that work together to provide a unified user experience:

- **rk-mf-master**: Main shell application that coordinates and loads other microfrontends
- **rk-mf-central-estoque**: Inventory management interface
- **rk-mf-central-vendas**: Sales management interface

This microfrontend architecture allows teams to develop, deploy, and maintain different parts of the application independently while maintaining a cohesive user experience.

## DevOps & Deployment

### Docker Infrastructure
The **dockers** folder contains comprehensive Docker configurations and deployment scripts:

- **Dockerfiles** for all microservices
- **Docker Compose** configurations for local development
- **Deployment scripts** for production environments
- **Jenkins pipeline configurations** for CI/CD automation

### CI/CD Pipeline
The project utilized **Jenkins** for continuous integration and deployment, with automated pipelines for building, testing, and deploying microservices to various environments.

## Development Tools

### Metadata Generator Extension
**metadata-angular-extension** represents the first version of a metadata generation tool for Angular projects. This tool was later evolved and moved to a separate repository: [TypeTracker](https://github.com/EdmarFn/TypeTracker) - a Visual Studio Code extension that automatically generates metadata classes for TypeScript projects.

## Technology Stack

- **Backend**: Java 8+, Spring Boot, Spring Cloud
- **Frontend**: Angular 9, TypeScript
- **Database**: PostgreSQL
- **Service Discovery**: Netflix Eureka
- **API Gateway**: Netflix Zuul
- **Configuration**: Spring Cloud Config
- **Containerization**: Docker
- **CI/CD**: Jenkins
- **Build Tools**: Maven, npm

## Project Status

⚠️ **DISCONTINUED**: This project is no longer actively maintained or developed. It serves as a reference implementation and historical artifact of a comprehensive marketplace integration platform.

## Getting Started (Historical Reference)

For developers interested in understanding the architecture or using this as a reference:

1. Ensure you have Java 8+, Maven, Node.js, and Docker installed
2. Clone the repository
3. Review the Docker configurations in the `dockers` folder
4. Examine the microservice implementations for architectural patterns
5. Check the Angular microfrontend implementations for frontend architecture

## Contributing

As this project is discontinued, contributions are not actively sought. However, the codebase remains available for educational purposes and architectural reference.

## License

[Add your license information here]

## Acknowledgments

- **Edmar Fagundes** - Original developer and architect
- **Spring Framework** - Microservices foundation
- **Netflix OSS** - Service discovery and gateway components
- **Angular Team** - Frontend framework

---

*This README documents a discontinued project that represents 6 years of development effort in building a comprehensive Brazilian marketplace integration platform.*
