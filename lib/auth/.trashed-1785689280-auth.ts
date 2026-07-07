import { UserRole } from "./roles";

export interface User {

    id:number;

    name:string;

    email:string;

    role:UserRole;

}