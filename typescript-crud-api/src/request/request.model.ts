// src/request/request.model.ts
import { DataTypes, Model, Optional } from 'sequelize';
import type { Sequelize } from 'sequelize';

export interface RequestItem {
    name: string;
    qty: number;
}

export interface RequestAttributes {
    id: number;
    type: string;
    items: RequestItem[];
    status: string;
    date: Date;
    employeeEmail: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface RequestCreationAttributes
    extends Optional<
        RequestAttributes,
        'id' | 'status' | 'date' | 'createdAt' | 'updatedAt'
    > {}

export class Request
    extends Model<RequestAttributes, RequestCreationAttributes>
    implements RequestAttributes {
    public id!: number;
    public type!: string;
    public items!: RequestItem[];
    public status!: string;
    public date!: Date;
    public employeeEmail!: string;
    public readonly createdAt!: Date;
    public readonly updatedAt!: Date;
}

export default function (sequelize: Sequelize): typeof Request {
    Request.init(
        {
            id: {
                type: DataTypes.INTEGER,
                autoIncrement: true,
                primaryKey: true,
            },
            type: {
                type: DataTypes.STRING,
                allowNull: false,
            },
            items: {
                type: DataTypes.JSON,
                allowNull: false,
                defaultValue: [],
            },
            status: {
                type: DataTypes.STRING,
                allowNull: false,
                defaultValue: 'Pending',
            },
            date: {
                type: DataTypes.DATE,
                allowNull: false,
                defaultValue: DataTypes.NOW,
            },
            employeeEmail: {
                type: DataTypes.STRING,
                allowNull: false,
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
            modelName: 'Request',
            tableName: 'Requests',
            timestamps: true,
        }
    );

    return Request;
}
