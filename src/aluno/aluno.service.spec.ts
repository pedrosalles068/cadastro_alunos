import { Test, TestingModule } from '@nestjs/testing';
import { BadRequestException } from '@nestjs/common';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AlunoService } from './aluno.service';
import { Aluno } from './aluno';

describe('AlunoService', () => {
  let service: AlunoService;
  let repository: Repository<Aluno>;

  // Mock do Repository
  const mockAlunoRepository = {
    save: jest.fn(),
    find: jest.fn(),
    findOne: jest.fn(),
    remove: jest.fn(),
    delete: jest.fn(),
  };

  beforeEach(async () => {
    // Limpar todos os mocks
    jest.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AlunoService,
        {
          provide: getRepositoryToken(Aluno),
          useValue: mockAlunoRepository,
        },
      ],
    }).compile();

    service = module.get<AlunoService>(AlunoService);
    repository = module.get<Repository<Aluno>>(getRepositoryToken(Aluno));

    // Configurar mocks padrão
    mockAlunoRepository.findOne.mockResolvedValue(null);
  });

  describe('Validação de Nome', () => {
    it('deve lançar erro quando nome é vazio', async () => {
      await expect(service.cadastrarAluno('', 20, 'aluno@email.com', 8)).rejects.toThrow(
        BadRequestException,
      );
    });

    it('deve lançar erro quando nome tem menos de 3 caracteres', async () => {
      await expect(service.cadastrarAluno('Jo', 20, 'aluno@email.com', 8)).rejects.toThrow(
        BadRequestException,
      );
    });

    it('deve aceitar nome válido com 3 caracteres', async () => {
      const alunoMock = new Aluno('João', 20, 'joao@email.com', 8);
      alunoMock.id = 1;
      mockAlunoRepository.save.mockResolvedValue(alunoMock);

      const aluno = await service.cadastrarAluno('João', 20, 'joao@email.com', 8);
      expect(aluno.nome).toBe('João');
      expect(mockAlunoRepository.save).toHaveBeenCalled();
    });

    it('deve aceitar nome válido com mais de 3 caracteres', async () => {
      const alunoMock = new Aluno('João Silva', 20, 'joao@email.com', 8);
      alunoMock.id = 1;
      mockAlunoRepository.save.mockResolvedValue(alunoMock);

      const aluno = await service.cadastrarAluno('João Silva', 20, 'joao@email.com', 8);
      expect(aluno.nome).toBe('João Silva');
      expect(mockAlunoRepository.save).toHaveBeenCalled();
    });
  });

  describe('Validação de Idade', () => {
    it('deve lançar erro quando idade é menor que 16', async () => {
      await expect(service.cadastrarAluno('João Silva', 15, 'joao@email.com', 8)).rejects.toThrow(
        BadRequestException,
      );
    });

    it('deve aceitar idade igual a 16', async () => {
      const alunoMock = new Aluno('João Silva', 16, 'joao@email.com', 8);
      alunoMock.id = 1;
      mockAlunoRepository.save.mockResolvedValue(alunoMock);

      const aluno = await service.cadastrarAluno('João Silva', 16, 'joao@email.com', 8);
      expect(aluno.idade).toBe(16);
    });

    it('deve aceitar idade válida', async () => {
      const alunoMock = new Aluno('João Silva', 20, 'joao@email.com', 8);
      alunoMock.id = 1;
      mockAlunoRepository.save.mockResolvedValue(alunoMock);

      const aluno = await service.cadastrarAluno('João Silva', 20, 'joao@email.com', 8);
      expect(aluno.idade).toBe(20);
    });

    it('deve lançar erro quando idade é maior que 100', async () => {
      await expect(service.cadastrarAluno('João Silva', 101, 'joao@email.com', 8)).rejects.toThrow(
        BadRequestException,
      );
    });

    it('deve aceitar idade igual a 100', async () => {
      const alunoMock = new Aluno('João Silva', 100, 'joao@email.com', 8);
      alunoMock.id = 1;
      mockAlunoRepository.save.mockResolvedValue(alunoMock);

      const aluno = await service.cadastrarAluno('João Silva', 100, 'joao@email.com', 8);
      expect(aluno.idade).toBe(100);
    });
  });

  describe('Validação de Email', () => {
    it('deve lançar erro quando email não contém @', async () => {
      await expect(service.cadastrarAluno('João Silva', 20, 'joaoemail.com', 8)).rejects.toThrow(
        BadRequestException,
      );
    });

    it('deve lançar erro quando email não contém ponto', async () => {
      await expect(service.cadastrarAluno('João Silva', 20, 'joao@email', 8)).rejects.toThrow(
        BadRequestException,
      );
    });

    it('deve aceitar email válido', async () => {
      const alunoMock = new Aluno('João Silva', 20, 'joao@email.com', 8);
      alunoMock.id = 1;
      mockAlunoRepository.save.mockResolvedValue(alunoMock);

      const aluno = await service.cadastrarAluno('João Silva', 20, 'joao@email.com', 8);
      expect(aluno.email).toBe('joao@email.com');
    });

    it('deve aceitar email com múltiplos pontos', async () => {
      const alunoMock = new Aluno('João Silva', 20, 'joao@email.co.uk', 8);
      alunoMock.id = 1;
      mockAlunoRepository.save.mockResolvedValue(alunoMock);

      const aluno = await service.cadastrarAluno('João Silva', 20, 'joao@email.co.uk', 8);
      expect(aluno.email).toBe('joao@email.co.uk');
    });
  });

  describe('Validação de Nota', () => {
    it('deve lançar erro quando nota é menor que 0', async () => {
      await expect(service.cadastrarAluno('João Silva', 20, 'joao@email.com', -0.5)).rejects.toThrow(
        BadRequestException,
      );
    });

    it('deve aceitar nota igual a 0', async () => {
      const alunoMock = new Aluno('João Silva', 20, 'joao@email.com', 0);
      alunoMock.id = 1;
      mockAlunoRepository.save.mockResolvedValue(alunoMock);

      const aluno = await service.cadastrarAluno('João Silva', 20, 'joao@email.com', 0);
      expect(aluno.notaFinal).toBe(0);
    });

    it('deve aceitar nota válida', async () => {
      const alunoMock = new Aluno('João Silva', 20, 'joao@email.com', 7.5);
      alunoMock.id = 1;
      mockAlunoRepository.save.mockResolvedValue(alunoMock);

      const aluno = await service.cadastrarAluno('João Silva', 20, 'joao@email.com', 7.5);
      expect(aluno.notaFinal).toBe(7.5);
    });

    it('deve lançar erro quando nota é maior que 10', async () => {
      await expect(service.cadastrarAluno('João Silva', 20, 'joao@email.com', 10.5)).rejects.toThrow(
        BadRequestException,
      );
    });

    it('deve aceitar nota igual a 10', async () => {
      const alunoMock = new Aluno('João Silva', 20, 'joao@email.com', 10);
      alunoMock.id = 1;
      mockAlunoRepository.save.mockResolvedValue(alunoMock);

      const aluno = await service.cadastrarAluno('João Silva', 20, 'joao@email.com', 10);
      expect(aluno.notaFinal).toBe(10);
    });
  });

  describe('Cálculo de Status', () => {
    it('deve marcar como Aprovado quando nota é 7', async () => {
      const alunoMock = new Aluno('João Silva', 20, 'joao@email.com', 7);
      alunoMock.id = 1;
      mockAlunoRepository.save.mockResolvedValue(alunoMock);

      const aluno = await service.cadastrarAluno('João Silva', 20, 'joao@email.com', 7);
      expect(aluno.status).toBe('Aprovado');
    });

    it('deve marcar como Aprovado quando nota é 10', async () => {
      const alunoMock = new Aluno('João Silva', 20, 'joao@email.com', 10);
      alunoMock.id = 1;
      mockAlunoRepository.save.mockResolvedValue(alunoMock);

      const aluno = await service.cadastrarAluno('João Silva', 20, 'joao@email.com', 10);
      expect(aluno.status).toBe('Aprovado');
    });

    it('deve marcar como Aprovado quando nota está entre 7 e 10', async () => {
      const alunoMock = new Aluno('João Silva', 20, 'joao@email.com', 8.5);
      alunoMock.id = 1;
      mockAlunoRepository.save.mockResolvedValue(alunoMock);

      const aluno = await service.cadastrarAluno('João Silva', 20, 'joao@email.com', 8.5);
      expect(aluno.status).toBe('Aprovado');
    });

    it('deve marcar como Reprovado quando nota é 6.9', async () => {
      const alunoMock = new Aluno('João Silva', 20, 'joao@email.com', 6.9);
      alunoMock.id = 1;
      mockAlunoRepository.save.mockResolvedValue(alunoMock);

      const aluno = await service.cadastrarAluno('João Silva', 20, 'joao@email.com', 6.9);
      expect(aluno.status).toBe('Reprovado');
    });

    it('deve marcar como Reprovado quando nota é 0', async () => {
      const alunoMock = new Aluno('João Silva', 20, 'joao@email.com', 0);
      alunoMock.id = 1;
      mockAlunoRepository.save.mockResolvedValue(alunoMock);

      const aluno = await service.cadastrarAluno('João Silva', 20, 'joao@email.com', 0);
      expect(aluno.status).toBe('Reprovado');
    });

    it('deve marcar como Reprovado quando nota está entre 0 e 7', async () => {
      const alunoMock = new Aluno('João Silva', 20, 'joao@email.com', 5);
      alunoMock.id = 1;
      mockAlunoRepository.save.mockResolvedValue(alunoMock);

      const aluno = await service.cadastrarAluno('João Silva', 20, 'joao@email.com', 5);
      expect(aluno.status).toBe('Reprovado');
    });
  });

  describe('Teste de Sucesso Completo', () => {
    it('deve cadastrar um aluno válido com sucesso e calcular status', async () => {
      const alunoMock = new Aluno('João Silva', 20, 'joao@email.com', 8);
      alunoMock.id = 1;
      mockAlunoRepository.save.mockResolvedValue(alunoMock);

      const aluno = await service.cadastrarAluno('João Silva', 20, 'joao@email.com', 8);

      // Verificar se o cadastro foi realizado
      expect(aluno).toBeInstanceOf(Aluno);
      expect(aluno.nome).toBe('João Silva');
      expect(aluno.idade).toBe(20);
      expect(aluno.email).toBe('joao@email.com');
      expect(aluno.notaFinal).toBe(8);

      // Verificar se o status foi calculado corretamente
      expect(aluno.status).toBe('Aprovado');

      // Verificar se o save foi chamado
      expect(mockAlunoRepository.save).toHaveBeenCalled();
    });
  });

  describe('Desafio Extra - Email Único', () => {
    it('deve lançar erro quando tentar cadastrar aluno com email já existente', async () => {
      const alunoMock = new Aluno('João Silva', 20, 'joao@email.com', 8);
      alunoMock.id = 1;

      // Primeiro cadastro retorna null, depois retorna o aluno
      mockAlunoRepository.findOne.mockResolvedValueOnce(null);
      mockAlunoRepository.save.mockResolvedValueOnce(alunoMock);

      // Primeiro cadastro com sucesso
      await service.cadastrarAluno('João Silva', 20, 'joao@email.com', 8);

      // Segundo cadastro encontra email existente
      mockAlunoRepository.findOne.mockResolvedValueOnce(alunoMock);

      // Tentar cadastro com mesmo email
      await expect(
        service.cadastrarAluno('Maria Silva', 22, 'joao@email.com', 9),
      ).rejects.toThrow(BadRequestException);
    });

    it('deve permitir cadastro de alunos com emails diferentes', async () => {
      const aluno1Mock = new Aluno('João Silva', 20, 'joao@email.com', 8);
      aluno1Mock.id = 1;

      const aluno2Mock = new Aluno('Maria Silva', 22, 'maria@email.com', 9);
      aluno2Mock.id = 2;

      mockAlunoRepository.findOne.mockResolvedValueOnce(null);
      mockAlunoRepository.save.mockResolvedValueOnce(aluno1Mock);

      const aluno1 = await service.cadastrarAluno('João Silva', 20, 'joao@email.com', 8);

      mockAlunoRepository.findOne.mockResolvedValueOnce(null);
      mockAlunoRepository.save.mockResolvedValueOnce(aluno2Mock);

      const aluno2 = await service.cadastrarAluno('Maria Silva', 22, 'maria@email.com', 9);

      expect(aluno1.email).toBe('joao@email.com');
      expect(aluno2.email).toBe('maria@email.com');
      expect(mockAlunoRepository.save).toHaveBeenCalledTimes(2);
    });
  });
});
