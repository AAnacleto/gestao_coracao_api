import { Module } from '@nestjs/common';
import { ComponentesController } from './componentes.controller';
import { ComponentesService } from './componentes.service';

@Module({
  controllers: [ComponentesController],
  providers: [ComponentesService]
})
export class ComponentesModule {}
