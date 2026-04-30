import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsEmail, IsNumber, IsOptional, IsEnum, Min, MaxLength, MinLength } from 'class-validator';
import { EstadoPedido } from '../entities/pedido.entity';

export class CreatePedidoDto {
  @ApiProperty({ description: 'Número de pedido único', example: 'PED-2024-001' })
  @IsString()
  @MinLength(5)
  @MaxLength(50)
  numeroPedido: string;

  @ApiProperty({ description: 'Nombre del cliente', example: 'Juan Pérez' })
  @IsString()
  @MinLength(3)
  @MaxLength(100)
  cliente: string;

  @ApiProperty({ description: 'Email del cliente', example: 'juan@example.com' })
  @IsEmail()
  @MaxLength(150)
  emailCliente: string;

  @ApiProperty({ description: 'Monto total del pedido', example: 1500.50 })
  @IsNumber()
  @Min(0.01)
  montoTotal: number;

  @ApiPropertyOptional({ description: 'Estado del pedido', enum: EstadoPedido, default: EstadoPedido.PENDIENTE })
  @IsOptional()
  @IsEnum(EstadoPedido)
  estado?: EstadoPedido;

  @ApiPropertyOptional({ description: 'Dirección de entrega', example: 'Calle Principal 123' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  direccionEntrega?: string;

  @ApiPropertyOptional({ description: 'Notas adicionales', example: 'Entregar en horario de oficina' })
  @IsOptional()
  @IsString()
  notas?: string;
}