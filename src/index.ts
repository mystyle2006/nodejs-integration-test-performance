import "reflect-metadata";
import { AppDataSource } from "./data-source";

AppDataSource.initialize()
  .then(async () => {
    console.log("Database connection successful!");
  })
  .catch(error => console.log("데이터베이스 연결 중 에러 발생: ", error));
