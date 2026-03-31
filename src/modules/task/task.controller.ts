import { Body, Controller, Delete, Get, HttpCode, HttpException, HttpStatus, Param, ParseIntPipe, Post, Put, Req, UseGuards } from "@nestjs/common";
import { TaskService } from "./task.service";
import { CreateTaskDto } from "./dto/create-task.dto";
import { UpdateTaskDto } from "./dto/update-task.dto";
import { Task } from "./entities/task.entity";
import { ApiTags } from "@nestjs/swagger";
import { AuthGuard } from "src/common/guards/auth.guard";

@ApiTags('Tareas')
@UseGuards(AuthGuard)
@Controller("api/task")
export class TaskController {
    constructor(
        private readonly taskSvc: TaskService
    ) { }

    //? http://localhost:3000/api/task
    @Get()
    public async getTasks(@Req() request: any): Promise<any[]> {
        var { id } = request['user'];
        return await this.taskSvc.getTasks(id);
    }

    // %27%20OR%20%271%27=%271
    // ' OR '1' = '1
    // UNION SELECT * FROM users 
    //! GET http://localhost:3000/api/task/1
    // ParseIntPipe -> Valida que el parametro sea solo un numero entero.
    @Get(":id")
    public async getTaskById(@Param('id', ParseIntPipe) id: number, @Req() request: any): Promise<Task> {
        const user = request['user'];

        var task = await this.taskSvc.getTaskById(id, user.id);

        if (task) return task;
        else throw new HttpException("Task not found", HttpStatus.NOT_FOUND)

    }

    //* POST http://localhost:3000/api/task/
    @Post()
    public async insertTask(@Body() task: CreateTaskDto, @Req() request: any): Promise<any> {
        var { id } = request['user'];
        return await this.taskSvc.insertTask(task, id);
    }

    //! PUT http://localhost:3000/api/task/:id
    @Put(":id")
    public updateTask(@Param('id', ParseIntPipe) id: number, @Body() task: UpdateTaskDto, @Req() request: any): any {
        const user = request['user'];
        return this.taskSvc.updateTask(id,  user.id, task,);
    }

    //? DELETE http://localhost:3000/api/task/:id
    @Delete(":id")
    @HttpCode(HttpStatus.OK)
    public async deleteTask(@Param('id', ParseIntPipe) id: number, @Req() request: any): Promise<boolean> {
        const user = request['user'];

        try {
            await this.taskSvc.deleteTask(id, user.id);
        } catch (error) {
            throw new HttpException("Task not found", HttpStatus.NOT_FOUND)
        }
        return true;
    }
}
