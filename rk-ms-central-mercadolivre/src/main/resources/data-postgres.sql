ALTER TABLE public.anuncio_produto ALTER COLUMN descricao TYPE text USING descricao::text;
ALTER TABLE public.anuncio_produto ALTER COLUMN mensagem_de_erro_na_publicacao TYPE text USING descricao::text;

INSERT INTO public.anuncio_produto
(id, flag_ativo, data_hora_alteracao, data_hora_inclusao, email_responsavel_alteracao, email_responsavel_inclusao, id_estabelecimento, available_quantity, buying_mode, category_after_root, category_before_leaf, category_id, category_id_root, "condition", currency_id, descricao, id_ml, id_entrada_produto, listing_type_id, mensagem_de_erro_na_publicacao, price, title, video_id, warranty)
VALUES(1, true, '2020-06-08 23:36:09.120', '2020-06-08 23:33:43.966', NULL, NULL, 1, 12, 'buy_it_now', 'MLB436414', 'MLB436416', 'MLB436417', 'MLB1574', 'new', 'BRL', 'Organizador Flex 20L- SANREMO

Ref: 7614

Dimensões: (C)34CmX(L)49cmX(H)20cm. 

Composição: Polipropileno

Cor: Transparente

Descrição:

Organizador Flex 20L- SANREMO

A caixa organizadora da linha flex é indicada para organizar diversos ambientes como dormitórios,escritórios, lavanderias, salas de costura, dispensa, garagens, entre outros. Este organizador baixo oferece praticidade e funcionalidade, com o encaixe para as mãos que são bem confortáveis a ajudam em seu manuseio. Você pode armazenar com plena segurança variados tipos de pertences que eles estarão sempre protegidos de sujeiras com as suas tampas que tem simples encaixe devido as travas que proporcionam fechamento seguro. Prepare e simplifique seu dia a dia utilizando este incrível organizador branco que possui capacidade de armazenar 20 litros.

Dúvidas: 61 9 82892627. Pode retirar comigo na Asa Norte - Sqn 411.', 'MLB1552694699', 'E11P2', 'gold_special', NULL, 49.9, 'Organizador Plástico Sanremo 20L', NULL, NULL);
