INSERT INTO public.estabelecimento
(id, flag_ativo, data_hora_alteracao, data_hora_inclusao, email_responsavel_alteracao, email_responsavel_inclusao, cnpj, codigo)
VALUES(1, true, '2020-06-08 17:06:09.747', '2020-06-08 17:06:09.747', 'edmarfagunde@gmail.com', NULL, '00.000.000/000-10', 'teste');

INSERT INTO public.tb_user
(id_user, email, email_verified, image_url, "name", "password", provider, provider_id)
VALUES(1, 'edmarfagundestrf1@gmail.com', false, 'https://lh6.googleusercontent.com/--ZIV0SRvb1E/AAAAAAAAAAI/AAAAAAAAAAA/AMZuuckYhM5BZeCUvi8iaUDMfd-J6_UM8Q/photo.jpg', 'Edmar Fagundes', NULL, 'google', '102387164672973910152');

INSERT INTO public.tb_user_estabelecimentos
(user_id_user, estabelecimentos_id)
VALUES(1, 1);
