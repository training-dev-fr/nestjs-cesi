import { Column, DataType, HasMany, Model, Table } from "sequelize-typescript";
import { Task } from "../../tasks/entity/task.entity";

@Table({ tableName: 'user' })
export class User extends Model {
    @Column({
        type: DataType.STRING,
        allowNull: false
    })
    declare email: string;

    @Column({
        type: DataType.STRING,
        allowNull: false
    })
    declare password: string;

    @HasMany(() => Task)
    declare tasks: Task[];
}