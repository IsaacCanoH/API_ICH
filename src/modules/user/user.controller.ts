import { Body, Controller, Delete, Get, HttpCode, HttpException, HttpStatus, Param, ParseIntPipe, Patch, Post, Put, Req, UseGuards } from "@nestjs/common";
import { UserService } from "./user.service";
import { CreateUserDto } from "./dto/create-user.dto";
import { User } from "./entities/user.entity";
import { UpdateUserDTO } from "./dto/update-user.dto";
import { UtilService } from "src/common/services/util.service";
import { ApiOperation, ApiTags } from "@nestjs/swagger";
import { AuthGuard } from "src/common/guards/auth.guard";

@ApiTags('user')
@UseGuards(AuthGuard) // El Guard es global, lo que significa que aplica a todos los metodos del CRUD
@Controller("api/user")
export class UserController {
    constructor(
        private readonly usrSvc: UserService,
        private readonly utilSvc: UtilService
    ) {}

    @Get()
    @ApiOperation({ summary: 'Lista los usuarios disponibles'})
    public async getUsers(@Req() request: any): Promise<any[]> {
        var { id } = request['user'];
        
        return await this.usrSvc.getUsers(id);
    }

    @Get(':id')
    public async getUserById(@Param('id', ParseIntPipe) id: number): Promise<User> {
        var user = await this.usrSvc.getUserById(id);

        if (user) return user;
        else throw new HttpException("User not found", HttpStatus.NOT_FOUND);
    }

    //* POST http://localhost:3000/api/user
    @Post()
    public async insertUser(@Body() user: CreateUserDto): Promise<any>{
        var existingUser = await this.usrSvc.getUserByUsername(user.username)

        if (existingUser)
            throw new HttpException('Username already exists', HttpStatus.NOT_FOUND)
        
        const encryptedPassword = await this.utilSvc.hash(user.password);
        user.password = encryptedPassword;

        return await this.usrSvc.insertUser(user);
    }

    @Patch(':id')
    public async updateUser(@Param('id', ParseIntPipe) id: number, @Body() user: UpdateUserDTO): Promise<any> {
        var currentUser = await this.usrSvc.getUserById(id);
        if (!currentUser)
            throw new HttpException('User not found', HttpStatus.NOT_FOUND)
        
        return await this.usrSvc.updateUser(id, user);
        
    }

    @Delete(":id")
    @HttpCode(HttpStatus.OK)
    public async deleteUser(@Param('id', ParseIntPipe) id: number) {
        const tasks = await this.usrSvc.getTaskByUser(id);

        if(tasks.length > 0)
            throw new HttpException('The user has assigned task', HttpStatus.CONFLICT);

        const result = await this.usrSvc.deleteUser(id);
        if(!result)
            throw new HttpException('user not found', HttpStatus.NOT_FOUND);

        return true;
    }
}
