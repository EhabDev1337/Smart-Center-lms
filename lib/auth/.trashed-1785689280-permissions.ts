import { UserRole } from "./roles";

export const Permissions = {

    dashboard: [
        UserRole.ADMIN,
        UserRole.TEACHER,
        UserRole.STUDENT,
    ],

    admin: [
        UserRole.ADMIN,
    ],

    teacher: [
        UserRole.TEACHER,
    ],

    student: [
        UserRole.STUDENT,
    ],

};