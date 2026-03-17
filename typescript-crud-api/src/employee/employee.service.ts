// src/employee/employee.service.ts
import { db } from '../_helpers/db';
import { Employee } from './employee.model';

export const employeeService = {
    getAll,
    getById,
    create,
    update,
    delete: _delete,
};

async function getAll(): Promise<Employee[]> {
    return await db.Employee.findAll();
}

async function getById(id: number): Promise<Employee> {
    return await getEmployee(id);
}

async function create(params: {
    employeeId: string;
    userEmail: string;
    position: string;
    departmentId: number;
    hireDate?: string;
}): Promise<Employee> {
    const user = await db.User.findOne({ where: { email: params.userEmail } });
    if (!user) {
        throw new Error('User not found');
    }

    const department = await db.Department.findByPk(params.departmentId);
    if (!department) {
        throw new Error('Department not found');
    }

    return await db.Employee.create({
        employeeId: params.employeeId,
        userEmail: params.userEmail,
        position: params.position,
        departmentId: params.departmentId,
        hireDate: params.hireDate ? new Date(params.hireDate) : undefined,
    });
}

async function update(
    id: number,
    params: Partial<{
        employeeId: string;
        userEmail: string;
        position: string;
        departmentId: number;
        hireDate: string;
    }>
): Promise<void> {
    const emp = await getEmployee(id);

    if (params.userEmail) {
        const user = await db.User.findOne({ where: { email: params.userEmail } });
        if (!user) {
            throw new Error('User not found');
        }
    }

    if (params.departmentId) {
        const department = await db.Department.findByPk(params.departmentId);
        if (!department) {
            throw new Error('Department not found');
        }
    }

    const updateValues: any = {
        ...params,
    };

    if (params.hireDate) {
        updateValues.hireDate = new Date(params.hireDate);
    }

    await emp.update(updateValues);
}

async function _delete(id: number): Promise<void> {
    const emp = await getEmployee(id);
    await emp.destroy();
}

async function getEmployee(id: number): Promise<Employee> {
    const emp = await db.Employee.findByPk(id);
    if (!emp) {
        throw new Error('Employee not found');
    }
    return emp;
}
