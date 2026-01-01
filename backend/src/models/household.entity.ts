import { Entity, PrimaryGeneratedColumn, Column, OneToMany, ManyToOne, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { Patient } from './patient.entity';
import { HEW } from './hew.entity';

@Entity('households')
export class Household {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  householdCode: string;

  @Column()
  householdHeadName: string;

  @Column({ nullable: true })
  phoneNumber: string;

  @Column({ nullable: true })
  kebele: string;

  @Column({ type: 'decimal', precision: 10, scale: 8, nullable: true })
  latitude: number;

  @Column({ type: 'decimal', precision: 11, scale: 8, nullable: true })
  longitude: number;

  @Column({ default: 'LOW' })
  riskCategory: string;

  @Column({ default: 0 })
  memberCount: number;

  @ManyToOne(() => HEW, hew => hew.assignedHouseholds, { nullable: true })
  assignedHEW: HEW;

  @OneToMany(() => Patient, patient => patient.household)
  patients: Patient[];

  @Column({ default: true })
  isActive: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}