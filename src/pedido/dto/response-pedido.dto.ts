import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { EstadoPedido } from '../entities/pedido.entity';

export class ResponsePedidoDto {
  @ApiProperty({ description: 'ID único del pedido' })
  id: string;

  @ApiProperty({ description: 'Número de pedido único' })
  numeroPedido: string;

  @ApiProperty({ description: 'Nombre del cliente' })
  cliente: string;

  @ApiProperty({ description: 'Email del cliente' })
  emailCliente: string;

  @ApiProperty({ description: 'Monto total del pedido' })
  montoTotal: number;

  @ApiProperty({ description: 'Estado actual del pedido' })
  estado: EstadoPedido;

  @ApiPropertyOptional({ description: 'Dirección de entrega' })
  direccionEntrega?: string;

  @ApiPropertyOptional({ description: 'Notas adicionales' })
  notas?: string;

  @ApiProperty({ description: 'Fecha de creación' })
  createdAt: Date;

  @ApiProperty({ description: 'Fecha de última actualización' })
  updatedAt: Date;
}