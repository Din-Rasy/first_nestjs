import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Projects{
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    title: string;

    @Column()
    description: string;

    @Column()
    tech: string;

    @Column()
    detail: string;
}