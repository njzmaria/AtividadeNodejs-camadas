-- apagando banco de dados
drop database dbRoterioDiario;

-- criando o banco de dados
create database dbRoterioDiario;

-- acessando o banco de dados criado
use dbRoterioDiario;

-- criando as tabelas do banco de dados
create table tbRegistrosDiarios(
codReg int not null auto_increment,
atividade varchar(100) not null,
status_atv varchar(50),
primary key(codReg)
);

create table tbInstrutores(
codInst int not null auto_increment,
nome_inst varchar(100) not null,
especialidade varchar(100),
telefone varchar(20),
primary key(codInst)
);

create table tbEquipamentos(
codEquip int not null auto_increment,
nome_equip varchar(100) not null,
quantidade int not null,
status_equip varchar(50),
primary key(codEquip)
);

-- inserindo registros nas tabelas
insert into tbRegistrosDiarios(atividade, status_atv) values
('Canoagem','alugado'),
('Paraquedismo','disponivel'),
('Arco e Flecha','reservado'),
('Hipismo','disponivel'),
('Escalagem','alugado');

insert into tbInstrutores(nome_inst, especialidade, telefone) values 
('Carlos Mendes', 'Canoagem', '(11)90000-0001'),
('Fernanda Rocha', 'Paraquedismo', '(11)90000-0002'),
('Rafael Oliveira', 'Arco e Flecha', '(11)90000-0003'),
('Juliana Costa', 'Hipismo', '(11)90000-0004'),
('Brun0 Almeida', 'Escalagem', '(11)90000-0005');

insert into tbEquipamentos(nome_equip, quantidade, status_equip) values
('Caiaque', 8, 'Disponível'),
('Paraquedas', 6, 'Em manutenção'),
('Arco Recurvo', 12, 'Disponível'),
('Sela de montaria', 5, 'Em uso'),
('Cadeirinha de Escalada', 10, 'Disponível');

-- visualizando as tabelas criadas
--show tables;

-- visualizando as estruturas das tabelas criadas
--desc tbRegistrosDiarios;

-- visualizando os registros/dados nas tabelas
--select * from tbRegistrosDiarios;

-- busca por nome
--select * from tbRegistrosDiarios where atividade like '%i%';

-- busca por código
--select * from tbRegistrosDiarios where codReg = 3;

-- alterando registros diários
-- update tbRegistrosDiarios set atividade=?, status_atv=? where codReg=?;

-- excluindo registro diários
-- delete from tbRegistrosDiarios where codReg = ?