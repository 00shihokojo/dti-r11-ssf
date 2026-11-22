import { IsInt, IsIn } from 'class-validator';

// The department is not chosen on approval: it follows the designation (province) picked at registration.
export class ApproveUserDto {
    @IsInt()
    @IsIn([1, 2, 3], { message: 'role_id must be Superadmin (1), Admin (2) or Guest (3)' })
    role_id: number;
}
