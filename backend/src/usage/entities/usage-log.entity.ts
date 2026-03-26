import {
    Column,
    CreateDateColumn,
    Entity,
    JoinColumn,
    ManyToOne,
    PrimaryGeneratedColumn,
} from 'typeorm';
import { User } from '../../auth/entities/user.entity';

@Entity('usage_logs')
export class UsageLog {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  userId: string;

  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column({ nullable: true })
  applianceId: string;

  @Column({ nullable: true })
  applianceName: string;

  /** Date of usage in YYYY-MM-DD format */
  @Column({ type: 'date' })
  date: string;

  /** Hours the appliance was used */
  @Column({ type: 'decimal', precision: 5, scale: 2 })
  hoursUsed: number;

  /** kWh consumed = (wattage * hoursUsed) / 1000 */
  @Column({ type: 'decimal', precision: 10, scale: 4 })
  kwhConsumed: number;

  /** Wattage at time of logging */
  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  wattage: number;

  @Column({ nullable: true })
  notes: string;

  @CreateDateColumn()
  createdAt: Date;
}
