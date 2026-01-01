import { DataSource } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { HEW } from '../../models/hew.entity';
import { Household } from '../../models/household.entity';
import { Patient } from '../../models/patient.entity';

export async function seedDatabase(dataSource: DataSource) {
  const hewRepository = dataSource.getRepository(HEW);
  const householdRepository = dataSource.getRepository(Household);
  const patientRepository = dataSource.getRepository(Patient);

  console.log('🌱 Seeding database...');

  // Create HEWs
  const hews = [
    {
      hewCode: 'HEW-001',
      firstName: 'Alem',
      lastName: 'Tesfaye',
      phoneNumber: '+251911111111',
      password: await bcrypt.hash('password123', 10),
      healthPost: 'Addis Ketema Health Post',
      isSupervisor: true,
    },
    {
      hewCode: 'HEW-002',
      firstName: 'Bereket',
      lastName: 'Getachew',
      phoneNumber: '+251922222222',
      password: await bcrypt.hash('password123', 10),
      healthPost: 'Kirkos Health Post',
      isSupervisor: false,
    },
  ];

  const savedHews = await hewRepository.save(hews);
  console.log(`✅ Created ${savedHews.length} HEWs`);

  // Create Households
  const households = [
    {
      householdCode: 'HH-001',
      householdHeadName: 'Kebede Abebe',
      phoneNumber: '+251933333333',
      kebele: 'Kebele 01',
      latitude: 9.024325,
      longitude: 38.746453,
      riskCategory: 'MEDIUM',
      assignedHEW: savedHews[0],
    },
    {
      householdCode: 'HH-002',
      householdHeadName: 'Mulugeta Haile',
      phoneNumber: '+251944444444',
      kebele: 'Kebele 02',
      latitude: 9.025,
      longitude: 38.747,
      riskCategory: 'HIGH',
      assignedHEW: savedHews[1],
    },
  ];

  const savedHouseholds = await householdRepository.save(households);
  console.log(`✅ Created ${savedHouseholds.length} households`);

  // Create Patients
  const patients = [
    {
      patientCode: 'PAT-001',
      household: savedHouseholds[0],
      firstName: 'Tigist',
      lastName: 'Kebede',
      dateOfBirth: new Date('1990-05-15'),
      gender: 'FEMALE',
      chronicConditions: ['Hypertension'],
    },
    {
      patientCode: 'PAT-002',
      household: savedHouseholds[0],
      firstName: 'Samuel',
      lastName: 'Kebede',
      dateOfBirth: new Date('2018-03-20'),
      gender: 'MALE',
    },
    {
      patientCode: 'PAT-003',
      household: savedHouseholds[1],
      firstName: 'Marta',
      lastName: 'Mulugeta',
      dateOfBirth: new Date('1985-11-10'),
      gender: 'FEMALE',
      chronicConditions: ['Diabetes', 'Hypertension'],
    },
  ];

  const savedPatients = await patientRepository.save(patients);
  console.log(`✅ Created ${savedPatients.length} patients`);

  // Update household member counts
  for (const household of savedHouseholds) {
    const patientCount = await patientRepository.count({
      where: { household: { id: household.id } },
    });
    household.memberCount = patientCount;
    await householdRepository.save(household);
  }

  console.log('🎉 Database seeding completed!');
}

// Run seeder if called directly
if (require.main === module) {
  require('dotenv').config();
  const { AppDataSource } = require('../data-source');
  
  AppDataSource.initialize()
    .then(async (dataSource) => {
      await seedDatabase(dataSource);
      process.exit(0);
    })
    .catch((error) => {
      console.error('❌ Seeding failed:', error);
      process.exit(1);
    });
}