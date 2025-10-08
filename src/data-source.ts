import "reflect-metadata";
import { DataSource } from "typeorm";

export const AppDataSource = new DataSource({
    type: "mysql",
    host: "localhost",
    port: 3350,
    username: "test_user",
    password: "test_password",
    database: "test_db",
    synchronize: true,
    logging: false,
    entities: ["src/entity/**/*.ts"],
});
