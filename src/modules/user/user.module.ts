import { Module } from "@nestjs/common";
import { PrismaModule } from "src/common/prisma/prisma.module";
import { UserController } from "./user.controller";
import { UserService } from "./user.service";
import { UtilService } from "src/common/services/util.service";

@Module({
    imports: [PrismaModule],
    controllers: [UserController],
    providers: [UserService, UtilService]
})
export class UserModule { }