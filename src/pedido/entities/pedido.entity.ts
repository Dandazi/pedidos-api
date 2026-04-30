import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

export enum EstadoPedido {
  PENDIENTE = 'pendiente',
  EN_PROCESO = 'en_proceso',
  COMPLETADO = 'completado',
  CANCELADO = 'cancelado',
}

@Entity('pedidos')
export class Pedido {
  @ApiProperty({ description: 'ID único del pedido' })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({ description: 'Número de pedido único' })
  @Column({ unique: true })
  numeroPedido: string;

  @ApiProperty({ description: 'Nombre del cliente' })
  @Column({ length: 100 })
  cliente: string;

  @ApiProperty({ description: 'Email del cliente' })
  @Column({ length: 150 })
  emailCliente: string;

  @ApiProperty({ description: 'Monto total del pedido' })
  @Column({ type: 'decimal', precision: 10, scale: 2 })
  montoTotal: number;

  @ApiProperty({ description: 'Estado actual del pedido', enum: EstadoPedido })
  @Column({
    type: 'enum',
    enum: EstadoPedido,
    default: EstadoPedido.PENDIENTE,
  })
  estado: EstadoPedido;

  @ApiProperty({ description: 'Dirección de entrega (opcional)', required: false })
  @Column({ length: 255, nullable: true })
  direccionEntrega?: string;

  @ApiProperty({ description: 'Notas adicionales (opcional)', required: false })
  @Column({ type: 'text', nullable: true })
  notas?: string;

  @ApiProperty({ description: 'Fecha de creación' })
  @CreateDateColumn()
  createdAt: Date;

  @ApiProperty({ description: 'Fecha de última actualización' })
  @UpdateDateColumn()
  updatedAt: Date;
}