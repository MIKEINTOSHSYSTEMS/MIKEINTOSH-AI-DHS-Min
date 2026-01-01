import { Entity, PrimaryGeneratedColumn, Column, OneToMany, CreateDateColumn, UpdateDateColumn, BeforeInsert } from 'typeorm';
import { Household } from './household.entity';
import * as bcrypt from 'bcrypt';

@Entity('hews')
export class HEW {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  hewCode: string;

  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column({ unique: true })
  phoneNumber: string;

  @Column({ select: false })
  password: string;

  @Column({ default: 'ACTIVE' })
  status: string;

  @Column({ nullable: true })
  healthPost: string;

  @Column({ default: false })
  isSupervisor: boolean;

  @OneToMany(() => Household, household => household.assignedHEW)
  assignedHouseholds: Household[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @BeforeInsert()
  async hashPassword() {
    if (this.password) {
      this.password = await bcrypt.hash(this.password, 10);
    }
  }

  async validatePassword(password: string): Promise<boolean> {
    return bcrypt.compare(password, this.password);
  }

  get fullName(): string {
    return `${this.firstName} ${this.lastName}`;
  }
}