import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('alunos')
export class Aluno {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 255 })
  nome: string;

  @Column({ type: 'int' })
  idade: number;

  @Column({ type: 'varchar', length: 255, unique: true })
  email: string;

  @Column({ type: 'decimal', precision: 4, scale: 2 })
  notaFinal: number;

  @Column({ type: 'varchar', length: 20 })
  status: 'Aprovado' | 'Reprovado';

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  dataCadastro: Date;

  constructor(
    nome: string,
    idade: number,
    email: string,
    notaFinal: number,
  ) {
    this.nome = nome;
    this.idade = idade;
    this.email = email;
    this.notaFinal = notaFinal;
    this.status = notaFinal >= 7 ? 'Aprovado' : 'Reprovado';
    this.dataCadastro = new Date();
  }
}
