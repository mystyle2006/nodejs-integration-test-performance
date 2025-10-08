import {Point} from "@/entity/Point";
import {Repository} from "typeorm";

export async function bulkInsertPoints(count: number, pointRepository: Repository<Point>) {
  for (let key = 0; key < count; key++) {
    const point = new Point()
    point.point = key * 1_000
    await pointRepository.save(point);
  }
}
