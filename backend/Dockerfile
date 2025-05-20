# ---- Build Stage ----
FROM ubuntu:22.04 AS build

# Install Maven and dependencies
RUN apt-get update && \
    apt-get install -y maven openjdk-17-jdk && \
    apt-get clean

WORKDIR /app

# Copy project files
COPY pom.xml .
COPY src ./src

# Build the application
RUN mvn clean package -DskipTests

# ---- Runtime Stage ----
FROM azul/zulu-openjdk:17-latest AS runtime

WORKDIR /app

# Copy built jar from build stage
COPY --from=build /app/target/*.jar app.jar

EXPOSE 6060

ENTRYPOINT ["java", "-jar", "/app/app.jar"]
