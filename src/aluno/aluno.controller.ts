import {
  Controller,
  Post,
  Body,
  Get,
  Param,
  Delete,
  Put,
} from '@nestjs/common';
import { AlunoService } from './aluno.service';

@Controller('alunos')
export class AlunoController {
  constructor(private readonly alunoService: AlunoService) {}

  @Post('cadastro')
  async cadastrarAluno(
    @Body()
    body: {
      nome: string;
      idade: number;
      email: string;
      notaFinal: number;
    },
  ) {
    return await this.alunoService.cadastrarAluno(
      body.nome,
      body.idade,
      body.email,
      body.notaFinal,
    );
  }

  @Get()
  async obterAlunos() {
    return await this.alunoService.obterAlunos();
  }

  @Get(':id')
  async obterAlunoPorId(@Param('id') id: number) {
    return await this.alunoService.obterAlunoPorId(id);
  }

  @Put(':id')
  async atualizarAluno(
    @Param('id') id: number,
    @Body() body: { nome?: string; idade?: number; notaFinal?: number },
  ) {
    return await this.alunoService.atualizarAluno(
      id,
      body.nome,
      body.idade,
      body.notaFinal,
    );
  }

  @Delete(':id')
  async removerAluno(@Param('id') id: number) {
    await this.alunoService.removerAluno(id);
    return { mensagem: 'Aluno removido com sucesso' };
  }
}
