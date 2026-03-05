import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Aluno } from './aluno';

@Injectable()
export class AlunoService {
  constructor(
    @InjectRepository(Aluno)
    private alunoRepository: Repository<Aluno>,
  ) {}

  /**
   * Cadastra um novo aluno no sistema
   * @param nome Nome do aluno
   * @param idade Idade do aluno
   * @param email Email do aluno
   * @param notaFinal Nota final do aluno
   * @returns Aluno cadastrado com status calculado
   */
  async cadastrarAluno(
    nome: string,
    idade: number,
    email: string,
    notaFinal: number,
  ): Promise<Aluno> {
    // Validar nome
    this.validarNome(nome);

    // Validar idade
    this.validarIdade(idade);

    // Validar email
    this.validarEmail(email);

    // Validar nota
    this.validarNota(notaFinal);

    // Validar email único (desafio extra)
    await this.validarEmailUnico(email);

    // Criar novo aluno (status é calculado no construtor)
    const aluno = new Aluno(nome, idade, email, notaFinal);

    // Salvar no banco de dados
    return await this.alunoRepository.save(aluno);
  }

  /**
   * Valida se o nome atende aos critérios
   * Regra 1: não pode ser vazio, deve ter pelo menos 3 caracteres
   */
  private validarNome(nome: string): void {
    if (!nome || nome.trim().length === 0) {
      throw new BadRequestException('Nome não pode ser vazio');
    }

    if (nome.trim().length < 3) {
      throw new BadRequestException(
        'Nome deve ter pelo menos 3 caracteres',
      );
    }
  }

  /**
   * Valida se a idade está no intervalo válido
   * Regra 2: deve ser >= 16 e <= 100
   */
  private validarIdade(idade: number): void {
    if (idade < 16) {
      throw new BadRequestException('Idade deve ser maior ou igual a 16');
    }

    if (idade > 100) {
      throw new BadRequestException('Idade deve ser menor ou igual a 100');
    }
  }

  /**
   * Valida se o email é válido
   * Regra 3: deve conter @ e ponto
   */
  private validarEmail(email: string): void {
    if (!email.includes('@')) {
      throw new BadRequestException('Email deve conter @');
    }

    if (!email.includes('.')) {
      throw new BadRequestException('Email deve conter ponto');
    }
  }

  /**
   * Valida se a nota está no intervalo válido
   * Regra 4: deve estar entre 0 e 10
   */
  private validarNota(nota: number): void {
    if (nota < 0) {
      throw new BadRequestException('Nota não pode ser menor que 0');
    }

    if (nota > 10) {
      throw new BadRequestException('Nota não pode ser maior que 10');
    }
  }

  /**
   * Valida se o email já foi cadastrado
   * Desafio extra: não permitir dois alunos com o mesmo email
   */
  private async validarEmailUnico(email: string): Promise<void> {
    const emailExistente = await this.alunoRepository.findOne({
      where: { email },
    });

    if (emailExistente) {
      throw new BadRequestException('Email já cadastrado');
    }
  }

  /**
   * Retorna todos os alunos cadastrados
   */
  async obterAlunos(): Promise<Aluno[]> {
    return await this.alunoRepository.find({
      order: { dataCadastro: 'DESC' },
    });
  }

  /**
   * Retorna um aluno por ID
   */
  async obterAlunoPorId(id: number): Promise<Aluno> {
    const aluno = await this.alunoRepository.findOne({ where: { id } });
    if (!aluno) {
      throw new BadRequestException('Aluno não encontrado');
    }
    return aluno;
  }

  /**
   * Remove um aluno
   */
  async removerAluno(id: number): Promise<void> {
    const aluno = await this.obterAlunoPorId(id);
    await this.alunoRepository.remove(aluno);
  }

  /**
   * Atualiza um aluno
   */
  async atualizarAluno(
    id: number,
    nome?: string,
    idade?: number,
    notaFinal?: number,
  ): Promise<Aluno> {
    const aluno = await this.obterAlunoPorId(id);

    if (nome) {
      this.validarNome(nome);
      aluno.nome = nome;
    }

    if (idade) {
      this.validarIdade(idade);
      aluno.idade = idade;
    }

    if (notaFinal !== undefined) {
      this.validarNota(notaFinal);
      aluno.notaFinal = notaFinal;
      aluno.status = notaFinal >= 7 ? 'Aprovado' : 'Reprovado';
    }

    return await this.alunoRepository.save(aluno);
  }

  /**
   * Limpa todos os alunos (útil para testes)
   */
  async limparAlunos(): Promise<void> {
    await this.alunoRepository.delete({});
  }
}
