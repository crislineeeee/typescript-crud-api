// src/employee/employee.model.ts
import { DataTypes, Model, Optional } from 'sequelize';
import type { Sequelize } from 'sequelize';

export interface EmployeeAttributes {
    id: number;
    employeeId: string;
    userEmail: string;
    position: string;
    departmentId: number;
    hireDate: Date;
    createdAt: Date;
    updatedAt: Date;
}

export interface EmployeeCreationAttributes
    extends Optional<
        EmployeeAttributes,
        'id' | 'createdAt' | 'updatedAt' | 'hireDate'
    > {}

export class Employee
    extends Model<EmployeeAttributes, EmployeeCreationAttributes>
    implements EmployeeAttributes {
    public id!: number;
    public employeeId!: string;
    public userEmail!: string;
    public position!: string;
    public departmentId!: number;
    public hireDate!: Date;
    public readonly createdAt!: Date;
    public readonly updatedAt!: Date;
}

export default function (sequelize: Sequelize): typeof Employee {
    Employee.init(
        {
            id: {
                type: DataTypes.INTEGER,
                autoIncrement: true,
                primaryKey: true,
            },
            employeeId: {
                type: DataTypes.STRING,
                allowNull: false,
                unique: true,
            },
            userEmail: {
                type: DataTypes.STRING,
                allowNull: false,
            },
            position: {
                type: DataTypes.STRING,
                allowNull: false,
            },
            departmentId: {
                type: DataTypes.INTEGER,
                allowNull: false,
            },
            hireDate: {
                type: DataTypes.DATE,
                allowNull: true,
            },
            createdAt: {
                type: DataTypes.DATE,
                allowNull: false,
                defaultValue: DataTypes.NOW,
            },
            updatedAt: {
                type: DataTypes.DATE,
                allowNull: false,
                defaultValue: DataTypes.NOW,
            },
        },
        {
            sequelize,
            modelName: 'Employee',
            tableName: 'Employees',
            timestamps: true,
        }
    );

    return Employee;
}
