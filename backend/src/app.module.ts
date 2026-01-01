import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './api/auth/auth.module';
import { PatientsModule } from './api/patients/patients.module';
import { HouseholdsModule } from './api/households/households.module';
import { TasksModule } from './api/tasks/tasks.module';
import { FormsModule } from './api/forms/forms.module';

@Module({
  imports: [
    ConfigModule.forRoot(),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT) || 5432,
      username: process.env.DB_USER || 'merqdhs_admin',
      password: process.env.DB_PASSWORD || 'merqdhs_password',
      database: process.env.DB_NAME || 'merqdhs',
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: process.env.NODE_ENV !== 'production',
    }),
    AuthModule,
    PatientsModule,
    HouseholdsModule,
    TasksModule,
    FormsModule,
  ],
})
export class AppModule {}