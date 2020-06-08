INSERT INTO public.variaveleoperacao (id,flag_ativo,data_hora_alteracao,data_hora_inclusao,email_responsavel_alteracao,email_responsavel_inclusao,id_estabelecimento,descricao,nome,operacao,tipo_valor_em_que_incide,valor) VALUES 
(1,true,NULL,'2020-06-07 22:09:35.946',NULL,NULL,1,'Percentual cobrado por venda pelo ML. Produtos abaixo de 120 reais, ainda pagam 5 reais por unidade.','CLÁSSICO ML PORCENTAGEM','MULTIPLICACAO','FINAL',0.11)
,(2,true,NULL,'2020-06-07 22:10:48.530',NULL,NULL,1,'Taxa de 5 reais por unidade vendida quando produto tem valor menor que 120 reais','CLÁSSICO ML 5 P UND VL MENOR QUE 120','SOMA','FINAL',5)
,(3,true,NULL,'2020-06-07 22:11:32.585',NULL,NULL,1,'Imposto receita','iss 7 porcento NF','MULTIPLICACAO','FINAL',0.07)
,(4,true,NULL,'2020-06-07 22:12:47.177',NULL,NULL,1,'Lucro que desejo','Lucro','MULTIPLICACAO','PRINCIPAL',100)
;

INSERT INTO public.calculo (id,flag_ativo,data_hora_alteracao,data_hora_inclusao,email_responsavel_alteracao,email_responsavel_inclusao,id_estabelecimento,nome) VALUES 
(5,true,NULL,'2020-06-07 22:14:44.828',NULL,NULL,1,'VENDA ML')
;

INSERT INTO public.calculoevariaveleoperacao (flag_ativo,data_hora_alteracao,data_hora_inclusao,email_responsavel_alteracao,email_responsavel_inclusao,id_estabelecimento,posicao,calculo_id,variaveleoperacao_id) VALUES 
(true,NULL,'2020-06-07 22:14:45.193',NULL,NULL,1,1,5,4)
,(true,NULL,'2020-06-07 22:14:45.202',NULL,NULL,1,2,5,3)
,(true,NULL,'2020-06-07 22:14:45.205',NULL,NULL,1,3,5,2)
,(true,NULL,'2020-06-07 22:14:45.193',NULL,NULL,1,2,5,1)
;