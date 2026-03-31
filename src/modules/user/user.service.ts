import { Injectable } from "@nestjs/common";
import { PrismaService } from "src/common/prisma/prisma.service";
import { CreateUserDto } from "./dto/create-user.dto";
import { User } from "./entities/user.entity";
import { UpdateUserDTO } from "./dto/update-user.dto";

@Injectable()
export class UserService {
    constructor(
        private prisma: PrismaService
    ) {}

    public async getUsers(id: number): Promise<User[]> {
        const users = await this.prisma.users.findMany({
            orderBy: [{ name: "asc"}],
            select: {
                id: true,
                name: true,
                lastname: true,
                username: true,
                password: true,
                created_at: true
            },
            where: {
                id:{
                    not: id
                }
            }
        });

        return users;
    }

    public async getUserById(id: number): Promise<User | null> {
        const user = await this.prisma.users.findUnique({
            where: { id },
            select: {
                id: true,
                name: true,
                lastname: true,
                username: true,
                password: false,
                created_at: true
            }

        })

        return user;
    }

    //! Temporary function
    public async getUserByUsername(username: string): Promise<User | null> {
        return await this.prisma.users.findFirst({
            where: { username }
        });
    }

    public async getTaskByUser(user_id: number) {
        const tasks = await this.prisma.task.findMany({
            where: {
                user_id
            }
        });

        return tasks;
    }

    public async insertUser(user: CreateUserDto): Promise<User> {
        const newUser = this.prisma.users.create({
            data: user,
            select: {
                id: true,
                name: true,
                lastname: true,
                username: true,
                password: false,
                created_at: true
            }
        });

        return newUser;
    }

    public async updateUser(id: number, userUpdate: UpdateUserDTO): Promise<User> {
        const user = await this.prisma.users.update({
            where: { id },
            data: userUpdate,
            select: {
                id: true,
                name: true,
                lastname: true,
                username: true,
                password: false,
                created_at: true
            }
        });

        return user;
    }

    public async deleteUser(id:number): Promise<User> {
        const user  = await this.prisma.users.delete({
            where: {
                id
            }
        })

        return user;
    }
}