import {AppDataSource} from "@/data-source";
import {Point} from "@/entity/Point";
import {bulkInsertPoints} from "@/generator";

describe("Point Entity Test 3", () => {
    beforeAll(async () => {
        await AppDataSource.initialize();
    });

    afterAll(async () => {
        await AppDataSource.destroy();
    });

    describe('PointEntity: 30,000 times', () => {
        it("Create Point 10_000 times", async () => {
            const pointRepository = AppDataSource.getRepository(Point);
            await bulkInsertPoints(10_000, pointRepository)
        });

        it("Create Point 10_000 times", async () => {
            const pointRepository = AppDataSource.getRepository(Point);
            await bulkInsertPoints(10_000, pointRepository)
        });

        it("Create Point 10_000 times", async () => {
            const pointRepository = AppDataSource.getRepository(Point);
            await bulkInsertPoints(10_000, pointRepository)
        });
    })
});
