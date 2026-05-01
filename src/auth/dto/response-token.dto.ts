import { ApiProperty } from '@nestjs/swagger';

export class ResponseTokenDto {
  @ApiProperty({ description: 'Token JWT de acceso' })
  access_token: string;

  @ApiProperty({ description: 'Información del usuario' })
  user: {
    id: string;
    email: string;
    nombre: string;
  };
}