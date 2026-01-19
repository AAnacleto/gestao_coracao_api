import { Controller, Get } from '@nestjs/common';
import { ComponentesService } from './componentes.service';

@Controller('componentes')
export class ComponentesController {
  constructor(private readonly service: ComponentesService) {}

 @Get('pre-inscritos')
listar() {
  return this.service.listarPreInscritos();
}

@Get('pre-inscritos/total')
total() {
  return this.service.totalPreInscritos();
}

@Get('pre-inscritos/damas')
damas() {
  return this.service.listarDamas();
}

@Get('pre-inscritos/cavalheiros')
cavaleiros() {
  return this.service.listarCavaleiros();
}

@Get('pre-inscritos/damas/total')
totalDamas() {
  return this.service.totalDamas();
}

@Get('pre-inscritos/cavalheiros/total')
totalCavaleiros() {
  return this.service.totalCavaleiros();
}
}
