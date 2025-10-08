import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity()
export class Point {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ default: 0 })
    point!: number;
}
