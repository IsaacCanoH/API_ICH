import { Inject, Injectable } from "@nestjs/common";
import { CreateTaskDto } from "./dto/create-task.dto";
import { Client } from "pg";
import { Task } from "./entities/task.entity";
import { UpdateTaskDto } from "./dto/update-task.dto";
import { PrismaService } from "src/common/prisma/prisma.service";

@Injectable()
export class TaskService {

    constructor(
        @Inject('DATABASE_CONNECTION') private db: Client,
        private prisma: PrismaService
    ) { }
    private tasks: any[] = [];

    public async getTasks(id: number): Promise<Task[]> {
        const tasks = await this.prisma.task.findMany({
            where:{
                user_id: id
            }
        });

        return tasks;
    }

    public async getTaskById(id: number, user_id: number): Promise<Task> {
        const task = await this.prisma.task.findUniqueOrThrow({
            where: { 
                id,
                user_id
            }
        });

        return task;
    }

    public async insertTask(task: CreateTaskDto, id: number): Promise<Task> {
        const newTask = await this.prisma.task.create({
            data: {
                ...task,
                user_id: id
            }
        });

        return newTask;
    }

    public async updateTask(id: number, user_id: number, taskUpdate: UpdateTaskDto): Promise<Task> {
        const task = await this.prisma.task.update({
            where: { 
                id,
                user_id
            },
            data: taskUpdate
        })

        return task;
    }

    public async deleteTask(id: number, user_id: number): Promise<Task> {
        const task = await this.prisma.task.delete({
            where: { 
                id,
                user_id 
            }
        })

        return task;
    }
}