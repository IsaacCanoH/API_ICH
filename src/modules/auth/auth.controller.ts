import { Body, Controller, Get, HttpCode, HttpStatus, Param, Post, Req, UnauthorizedException, UseGuards } from "@nestjs/common";
import { AuthService } from './auth.service';
import { ApiOperation } from "@nestjs/swagger";
import { AuthDTO } from "./dto/auth.dto";
import { UtilService } from "src/common/services/util.service";
import { AuthGuard } from "src/common/guards/auth.guard";
import { AppException } from "src/common/exceptions/app.exception";

// Especificar la ruta
@Controller("api/auth")
export class AuthController {
    constructor(
        private readonly authSvc: AuthService,
        private readonly utilSvc: UtilService
    ) { }

    //* POST /register 200

    @Post("/login")
    @HttpCode(HttpStatus.OK)
    @ApiOperation({ summary: 'Verifica las credenciales y genera un JWT' })
    public async login(@Body() login: AuthDTO): Promise<any> {
        const { username, password } = login;

        // TODO: Verificar usuario y contraseña
        const user = await this.authSvc.getUserByUsername(username);

        if (!user)
            throw new UnauthorizedException('El usuario y/o contraseña es incorrecto');

        if (await this.utilSvc.checkPassword(password, user.password!)) {
            // Obtener la informacion a enviar (payload)
            const {password, ...payload} = user;

            // FIXME: Generar refresh token por 7d
            const refresh = await this.utilSvc.generateJWT(payload, '7d')
            const hashRT = await this.utilSvc.hash(refresh)

            await this.authSvc.updateHash(payload.id, hashRT)

            // Generar token de acceso por 1h
            payload.hash = hashRT
            const jwt = await this.utilSvc.generateJWT(payload, '1h');
        
            return { 
                access_token: jwt, 
                // Agregar un cookie HttpOnly que nos ayudara en el front
                refresh_token: hashRT 
            };
        } else {
            throw new UnauthorizedException('El usuario y/o contraseña es incorrecto');
        }
    }

    @Get("me")
    @UseGuards(AuthGuard)
    @ApiOperation({ summary: 'Extrae el ID del usuario desde el token y busca la informacion' })
    public async getProfile(@Req() request: any) {
        const user = request['user'];
        return user;
    }

    @Post("refresh")
    @HttpCode(HttpStatus.OK)
    @UseGuards(AuthGuard)
    @ApiOperation({ summary: 'Recibe un "Refresh Token", valida que no haya expirado en un nuevo "Acces Token"' })
    public async refreshToken(@Req() request: any) {
        // Obtener el usuario
        const userSession = request['user'];
        const user = await this.authSvc.getUserById(userSession.id);

        console.log("sesion", userSession);
        console.log("db", user);

        if (!user || !user.hash) throw new AppException('Acceso denegado', HttpStatus.FORBIDDEN, '0');

        // TODO: Comparar el token recibido con el token guardado
        if (userSession.hash != user.hash) throw new AppException('Token Invalido', HttpStatus.FORBIDDEN, '0');
        
        // TODO: Si el token es valido se generar nuevos tokens
        return {
            token: '',
            refresh_token: ''
        }

    }

    @Post("logout")
    @UseGuards(AuthGuard)
    @HttpCode(HttpStatus.NO_CONTENT)
    @ApiOperation({ summary: 'Invalida los tokens en el lado del servidor y limpia las cookies' })
    // Tener cuidado con esto en el frontend, para evitar que las cuentas no se bloquen
    public async logout(@Req() request: any) {
        const session = request['user'];
        const user = await this.authSvc.updateHash(session.id,null);
        return user;
    }
}

// git commit -m "fix: Correccion de refresh token y logout para el inicio de sesión"