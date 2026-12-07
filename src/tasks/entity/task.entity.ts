import { Column, DataType, Model, Table } from "sequelize-typescript";

@Table({ tableName: 'task' })
export class Task extends Model {
    @Column({
        type: DataType.STRING,
        allowNull: false
    })
    declare title: string;

    @Column({
        type: DataType.BOOLEAN,
        defaultValue: false
    })
    declare completed: boolean;
}