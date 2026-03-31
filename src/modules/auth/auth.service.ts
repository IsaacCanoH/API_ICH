import { Injectable } from "@nestjs/common";
import { PrismaService } from "src/common/prisma/prisma.service";
import { User } from "../user/entities/user.entity";

@Injectable()
export class AuthService {

    constructor(
        private readonly prisma: PrismaService
    ) {}

    public async getUserByUsername(username: string): Promise<User | null> {
        return await this.prisma.users.findFirst({
            where: { username }
        });
    }

    public async getUserById(id: number): Promise<User | null> {
        return await this.prisma.users.findFirst({
            where: { id: id }
        });
    }

    public async updateHash(user_di: number, hash: string | null): Promise<User> {
        return await this.prisma.users.update({
            where: { id: user_di },
            data: { hash }
        });
    }

    // Ser restrictivo con las funciones
    public logIn(): string {
        return "Sesión exitosa";
    }
}