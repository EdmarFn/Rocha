INSERT INTO public.fabricante (id,flag_ativo,data_hora_alteracao,data_hora_inclusao,email_responsavel_alteracao,email_responsavel_inclusao,id_estabelecimento,contato,nome) VALUES 
(1,true,NULL,'2020-06-07 21:33:11.103',NULL,NULL,1,'televendas@sanremo.com.br','SANREMO S/A')
;

INSERT INTO public.produto (id,flag_ativo,data_hora_alteracao,data_hora_inclusao,email_responsavel_alteracao,email_responsavel_inclusao,id_estabelecimento,codigo,descricao,nome,fabricante_id) VALUES 
(2,true,'2020-06-07 21:48:22.564','2020-06-07 21:48:22.296',NULL,NULL,1,'SR931','Organizador Plastico Sanremo 20L 
487x331x196mm','ORGANIZADOR PLÁSTICO SANREMO 20L',1)
,(4,true,'2020-06-07 21:50:58.678','2020-06-07 21:50:58.528',NULL,NULL,1,'SR971','Organizador Plástico Sanremo 68L
631x441x331mm
','ORGANIZADOR PLÁSTICO SANREMO 68L',1)
,(3,true,'2020-06-07 21:51:29.524','2020-06-07 21:49:37.872',NULL,NULL,1,'SR941','Organizador Plástico Sanremo 29L
487x331x276mm','ORGANIZADOR PLÁSTICO SANREMO 29L',1)
,(5,true,'2020-06-07 21:52:00.885','2020-06-07 21:52:00.741',NULL,NULL,1,'958','Organizador Plástico Sanremo 72L','ORGANIZADOR PLÁSTICO SANREMO 72L',1)
,(6,true,'2020-06-07 21:53:23.604','2020-06-07 21:53:23.474',NULL,NULL,1,'980','Organizador Plástico Sanremo 42L
650x445x245mm','ORGANIZADOR PLÁSTICO SANREMO 42l',1)
,(7,true,'2020-06-07 21:54:48.810','2020-06-07 21:54:48.672',NULL,NULL,1,'SR823/4','Cestou Roupas Infantil Plástico 32L
428x285x514mm','CESTO ROUPAS INFANTIL PLÁSTICO 32L',1)
,(8,true,'2020-06-07 21:56:02.044','2020-06-07 21:56:01.925',NULL,NULL,1,'SR823/40','Cesto Roupas Infantil Plástico Sanremo 32L
428x385x514mm','CESTO ROUPAS INFANTIL PLÁSTICO SANREMO 32L',1)
,(9,true,'2020-06-07 21:57:30.762','2020-06-07 21:57:30.641',NULL,NULL,1,'265','Roupeiro Plástico Sanremo 46,4L
542x369x530mm','ROUPEIRO PLÁSTICO SANREMO 46,4L',1)
,(10,true,'2020-06-07 21:58:35.076','2020-06-07 21:58:34.954',NULL,NULL,1,'SR283/20','Lixeira Basculante 30L
350x240x580mm','LIXEIRA BASCULANTE 30L',1)
;

INSERT INTO public.entrada (id,flag_ativo,data_hora_alteracao,data_hora_inclusao,email_responsavel_alteracao,email_responsavel_inclusao,id_estabelecimento,descricao,nome) VALUES 
(11,true,NULL,'2020-06-07 22:06:56.412',NULL,NULL,1,'Primeira compra na Sanremo','1 - SANREMO - 344328 - MAIO')
;

INSERT INTO public.entrada_produto (flag_ativo,data_hora_alteracao,data_hora_inclusao,email_responsavel_alteracao,email_responsavel_inclusao,id_estabelecimento,quantidade,valor_total,entrada_id,produto_id) VALUES 
(true,NULL,'2020-06-07 22:06:57.436',NULL,NULL,1,12,217.44,11,2)
,(true,NULL,'2020-06-07 22:06:57.567',NULL,NULL,1,6,152.7,11,8)
,(true,NULL,'2020-06-07 22:06:57.655',NULL,NULL,1,6,287.16,11,4)
,(true,NULL,'2020-06-07 22:06:57.963',NULL,NULL,1,12,271.2,11,3)
,(true,NULL,'2020-06-07 22:06:58.050',NULL,NULL,1,6,299.34,11,6)
,(true,NULL,'2020-06-07 22:06:58.115',NULL,NULL,1,6,439.86,11,5)
,(true,NULL,'2020-06-07 22:06:58.215',NULL,NULL,1,6,226.44,11,9)
,(true,NULL,'2020-06-07 22:06:58.293',NULL,NULL,1,6,152.7,11,7)
,(true,NULL,'2020-06-07 22:06:58.372',NULL,NULL,1,6,131.04,11,10)
;