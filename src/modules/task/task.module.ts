import { Module } from "@nestjs/common";
import { TaskController } from "./task.controller";
import { TaskService } from "./task.service";
import { databaseProvider } from "src/common/providers/database.provider";
import { PrismaModule } from "src/common/prisma/prisma.module";
import { UtilService } from "src/common/services/util.service";

@Module({
    imports: [PrismaModule],
    controllers: [ TaskController ],
    providers: [ TaskService, databaseProvider[0], UtilService ]
})
export class TaskModule {}