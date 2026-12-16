# IECP — Instituto Equatorial de Contenção Paranormal

Plataforma para uma única campanha de RPG paranormal. O IECP é uma interface institucional responsiva para mestra e agentes: operações, fichas, sessões, investigação, arquivo paranormal, inventário, comunicações, documentação, monitoramento, laboratório, saúde, diretoria e arquivo proibido.

## O que está implementado

- Central com indicadores, operações, painel M.A.R.I.A., Quatro Conselheiros, rolagem e terminal funcional.
- Navegação responsiva para todos os departamentos, com formulários e estados vazios explícitos.
- Motor de regras explicável da M.A.R.I.A.; ele nunca se apresenta como IA externa ou análise científica.
- Criador de ficha em etapas baseado em `Ordem Paranormal RPG` v1.2 e `Sobrevivendo ao Horror` v1.2: 26 origens do livro-base, 20 origens do suplemento, atributos, classes, perícias, trilha opcional, proficiências e cálculo inicial de PV/PE/SAN. Inclui a criação de Sobrevivente (NEX 0, estágio 1); progressões, poderes e trilhas posteriores continuam sujeitos à revisão da mestra.
- Recomendador de trilhas com questionário de perfil, filtros de classe/NEX, pontuação explicável, comparação de até três opções, sugestões de build e aplicação à ficha somente após confirmação. O catálogo começa vazio por segurança: a mesa cadastra as fontes e marca os registros que conferiu.
- Autenticação por e-mail, recuperação de senha e atualização em tempo real quando o Supabase está configurado.
- Migrações SQL com RLS, permissões da mestra e de conselheiros, Storage privado, documentos protegidos no banco e auditoria estrutural.
- Central de Missões com convocação por conselheiro, inscrições únicas, cronômetro sincronizado ao banco, sorteio automático persistente, notificações e histórico de resultado.
- Modo demonstração deliberadamente efêmero: não usa `localStorage` como banco compartilhado e não afirma sincronização.

## Estrutura

| Caminho | Finalidade |
| --- | --- |
| `index.html` | Interface e diálogos da aplicação. |
| `app.js` | Interface, regras da M.A.R.I.A. e fluxos operacionais. |
| `data-service.js` | Adaptador para Auth, PostgreSQL e Realtime do Supabase. |
| `config.example.js` | Modelo para inserir apenas URL e chave `anon` públicas. |
| `supabase/schema.sql` | Esquema inicial e políticas base. |
| `supabase/migrations/002_campaign_features.sql` | Sessões, conselheiros, análises, Storage e segurança complementar. |
| `supabase/migrations/003_character_sheets.sql` | Poder de origem, contexto e fontes da ficha criada. |
| `supabase/migrations/004_trail_recommendations.sql` | Catálogo de trilhas, vínculos confirmados com fichas e políticas RLS. |
| `supabase/migrations/005_mission_calls.sql` | Convocações, inscrições, sorteios no servidor, notificações e agendamento persistente. |

## Configurar o Supabase

1. Crie um projeto no [Supabase](https://supabase.com/) e habilite o provedor de e-mail em Authentication.
2. Execute, nesta ordem, `supabase/schema.sql`, `supabase/migrations/002_campaign_features.sql`, `supabase/migrations/003_character_sheets.sql`, `supabase/migrations/004_trail_recommendations.sql` e `supabase/migrations/005_mission_calls.sql` no SQL Editor.
3. Copie `config.example.js` para `config.js` e informe a URL do projeto e a chave `anon` pública. A `service_role` jamais deve ir para o navegador, para `config.js` ou para o repositório.
4. Crie a conta da mestra no painel Authentication. Após o primeiro login, execute no SQL Editor, trocando o UUID:

```sql
update public.profiles
set role = 'mestra'
where id = 'UUID_DA_USUARIA_MESTRA';
```

5. Crie as contas dos jogadores pelo painel de Authentication ou pelo fluxo “Criar acesso”. Perfis novos recebem o papel `agente`; vincule cada um ao respectivo registro em `public.agents.profile_id` como mestra.
6. Crie registros de conselheiros, missões e agentes pela Diretoria. Os nomes dos conselheiros não precisam de alteração no código.

Para permitir que uma conta publique como conselheiro, a mestra deve atribuir o papel e vincular a identidade institucional correspondente:

```sql
update public.profiles set role = 'conselheiro' where id = 'UUID_DO_CONSELHEIRO';
update public.counselors set profile_id = 'UUID_DO_CONSELHEIRO' where id = 'UUID_DO_REGISTRO_DO_CONSELHEIRO';
```

Cada registro de `counselors` também tem `visual_identity` (JSON). A Central consome `primary`, `secondary`, `effect` e `sender`, permitindo mudar a identidade de um comunicado sem alterar o frontend. Exemplo: `{"primary":"#a875ff","secondary":"#191127","effect":"static","sender":"M.A.R.I.A"}`.

A migration de missões instala uma tarefa `pg_cron` a cada minuto. Ela chama `process_due_mission_draws()` no banco, portanto o encerramento e o sorteio continuam funcionando sem abas abertas. Confirme que a extensão `pg_cron` está disponível no projeto Supabase antes de executar a migration.

O bucket `iecp-private` é criado pela migration e permanece privado. Arquivos devem ser enviados com caminhos registrados em `documents.storage_path` ou `evidence.storage_path`; as políticas de Storage conferem a mesma autorização antes do download.

## Executar localmente

Use um servidor estático — abrir o HTML diretamente pode bloquear a importação do cliente Supabase em alguns navegadores:

```powershell
npx serve .
```

O modo sem Supabase é uma apresentação visual funcional, com dados em memória. O catálogo manual de trilhas é a única exceção: ele fica no armazenamento local deste navegador para permitir edição offline; não é compartilhado nem substitui o banco. Não use esse modo para dados reais, nem como prova de autenticação, RLS ou sincronização.

## Segurança e limites operacionais

- RLS é a fonte de autorização; ocultar menus não é considerado proteção.
- A mestra é atribuída somente de forma administrativa. Agentes não podem conceder a si mesmos esse papel.
- A RPC `update_my_agent_notes` limita a edição própria aos campos narrativos autorizados; NEX, patente e vínculo de perfil ficam sob gestão da mestra.
- O histórico de criação e de ações administrativas fica preparado nas tabelas de auditoria. Para registrar cada login com IP/dispositivo, configure um webhook/Edge Function de auditoria do Supabase: o navegador não deve coletar ou forjar esse dado.
- Antes de publicar, teste com ao menos uma conta `mestra` e uma `agente`, especialmente URLs diretas de Storage e documentos ultrassecretos.

## Backup e publicação

Faça backup com `pg_dump` ou pelo painel do Supabase, incluindo Storage. Exemplo:

```powershell
supabase db dump --db-url "postgresql://..." --file backup-iecp.sql
```

Publique os arquivos estáticos em Vercel, Netlify, Cloudflare Pages ou hospedagem equivalente, configure a URL de produção em Authentication → URL Configuration e mantenha `config.js` com somente chaves públicas. A integração não é considerada online até que essas etapas sejam concluídas e testadas.
