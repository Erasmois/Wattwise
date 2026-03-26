import {
    Column,
    CreateDateColumn,
    Entity,
    JoinColumn,
    ManyToOne,
    PrimaryGeneratedColumn,
} from 'typeorm';
import { User } from '../../auth/entities/user.entity';

export enum TransactionStatus {
  PENDING = 'pending',
  SUCCESS = 'success',
  FAILED = 'failed',
}

@Entity('transactions')
export class Transaction {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  userId: string;

  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column()
  meterNumber: string;

  @Column()
  discoCode: string;

  @Column({ type: 'decimal', precision: 12, scale: 2 })
  amount: number;

  @Column({ nullable: true })
  token: string;

  @Column({ nullable: true })
  units: string;

  @Column({ nullable: true })
  requestReference: string;

  @Column({ nullable: true })
  transactionRef: string;

  @Column({ nullable: true })
  interswitchResponseCode: string;

  @Column({ nullable: true })
  interswitchResponseDescription: string;

  @Column({ default: TransactionStatus.PENDING })
  status: TransactionStatus;

  @Column({ nullable: true })
  paymentCode: string;

  @CreateDateColumn()
  createdAt: Date;
}
