// src/department/department.service.ts
import { db } from '../_helpers/db';
import { Department } from './department.model';

export const departmentService = {
    getAll,
    getById,
    create,
    update,
    delete: _delete,
};

async function getAll(): Promise<Department[]> {
    return await db.Department.findAll();
}

async function getById(id: number): Promise<Department> {
    return await getDepartment(id);
}

async function create(params: { name: string; description?: string }): Promise<Department> {
    return await db.Department.create({
        name: params.name,
        description: params.description || '',
    });
}

async function update(id: number, params: { name?: string; description?: string }): Promise<void> {
    const dep = await getDepartment(id);
    await dep.update(params);
}

async function _delete(id: number): Promise<void> {
    const dep = await getDepartment(id);
    await dep.destroy();
}

async function getDepartment(id: number): Promise<Department> {
    const dep = await db.Department.findByPk(id);
    if (!dep) {
        throw new Error('Department not found');
    }
    return dep;
}
