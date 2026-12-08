# NOVARA PLAY

**JOGA. EVOLUI. CONQUISTA.**

NOVARA PLAY é a plataforma de jogos digitais da **NOVARA ANGOLA**. O produto foi estruturado como website responsivo para computador e telemóvel, com jogos gratuitos de habilidade, perfis de jogador, XP, pontos virtuais e ranking.

## 1. Tecnologia

- Next.js 15 (App Router)
- React 19 + TypeScript
- Tailwind CSS 4
- Supabase Auth + PostgreSQL
- Supabase Row Level Security (RLS)
- GitHub Actions para verificação de tipos e build de produção

## 2. Funcionalidades implementadas

### Experiência pública
- Página inicial e apresentação da plataforma.
- Centro de jogos.
- Página de parcerias comerciais com formulário de contacto.
- Termos de Utilização e Política de Privacidade.
- Navegação adaptada a ecrãs pequenos e grandes.

### Jogadores
- Registo com nome, nome de jogador, e-mail e palavra-passe.
- Aceitação obrigatória dos Termos e da Política de Privacidade, validada também no servidor.
- Confirmação de e-mail e início/fim de sessão.
- Perfil com nome, XP e nível.
- Área pessoal e histórico de progressão.

### Jogos
- **Quiz Master:** 10 perguntas aleatórias, seleccionadas de um banco de 20, com limite de tempo.
- **Speed Challenge:** 10 rondas de cálculo mental, com respostas validadas no servidor.
- **Brain Master:** 10 desafios de padrões numéricos, com respostas validadas no servidor.
- As respostas correctas não são enviadas antecipadamente ao navegador.
- XP, níveis, pontuações e pontos virtuais são actualizados no banco de dados.
- Ranking global com campos públicos limitados.

### Painel do fundador
- Indicadores de jogadores, actividade e sessões de jogo.
- Registo manual de receitas e despesas em AOA.
- Separação entre movimentos confirmados, pendentes e cancelados.
- Gestão de empresas parceiras e campanhas de patrocínio.
- Registo de pagamentos parciais ou totais de patrocínios.
- Integração do pagamento registado com o livro interno de receitas.
- Gestão dos pedidos de parceria recebidos através da página pública.

## 3. Rotas principais

| Rota | Finalidade |
| --- | --- |
| `/` | Página inicial |
| `/games` | Centro de jogos |
| `/games/quiz-master` | Quiz Master |
| `/games/speed-challenge` | Speed Challenge |
| `/games/brain-master` | Brain Master |
| `/ranking` | Ranking global |
| `/register` | Criar conta |
| `/login` | Iniciar sessão |
| `/dashboard` | Área do jogador |
| `/admin` | Painel do fundador |
| `/admin/monetization` | Parceiros, campanhas e recebimentos |
| `/admin/leads` | Pedidos comerciais recebidos |
| `/parcerias` | Apresentação comercial e formulário |
| `/termos` | Termos de Utilização |
| `/privacidade` | Política de Privacidade |

## 4. Configuração local

Requisitos: Node.js 20 ou superior e npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Configura no ficheiro `.env.local`:

- `NEXT_PUBLIC_SUPABASE_URL` — URL do projecto Supabase.
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` — chave publicável do projecto.
- `NEXT_PUBLIC_SITE_URL` — URL local ou URL pública do website.

Nunca coloques uma chave `service_role` ou secret key em variáveis `NEXT_PUBLIC_`, no navegador ou no GitHub. O ficheiro `.env.local` está excluído do Git.

## 5. Supabase

Projecto Supabase: `NOVARA PLAY`.

A base de dados contém perfis, catálogo de jogos, sessões, livro de pontos virtuais, recompensas, estado privado dos jogos, utilizadores administradores, movimentos financeiros, parceiros, campanhas, pagamentos de patrocínio e pedidos comerciais.

### Segurança implementada
- RLS activado nas tabelas públicas e privadas verificadas.
- As tabelas privadas não concedem acesso directo aos papéis de navegador.
- A criação e actualização de XP e pontos é feita por funções de banco de dados, não por escrita directa do jogador.
- Funções privilegiadas usam `SECURITY DEFINER` com `search_path` vazio e verificações de autenticação/autorizações.
- A lista de administradores é privada e controlada por allowlist.
- A função pública do ranking expõe apenas os campos públicos necessários.
- O formulário de parcerias permite submissão, mas não leitura pública dos pedidos.

O Supabase Security Advisor ainda assinala avisos de funções `SECURITY DEFINER` executáveis por utilizadores autenticados e a função pública de ranking. Estes avisos correspondem a endpoints deliberados, com verificações internas e `search_path` vazio, mas devem continuar a ser revistos antes de uma operação comercial de grande escala. Não se declara uma auditoria de segurança independente.

### Activar o fundador
1. Cria uma conta normal em `/register` e confirma o e-mail.
2. Inicia sessão e abre `/admin`.
3. Copia o comando SQL apresentado pelo painel para o teu UUID autenticado.
4. Executa-o no SQL Editor do projecto Supabase.
5. Actualiza `/admin`.

Não uses UUID inventado nem disponibilizes um endpoint público para conceder permissões de administrador.

## 6. Modelo de negócio

As fontes de receita planeadas para a NOVARA PLAY incluem:
- Patrocínios de jogos e desafios.
- Publicidade e espaços promocionais.
- Subscrições Premium opcionais.
- Itens digitais cosméticos.
- Parcerias comerciais.

O painel permite registar manualmente contratos e recebimentos de patrocínios. O valor de um contrato não é receita recebida. Os registos financeiros são internos e não constituem facturação certificada, integração bancária ou gateway de pagamentos.

O resultado operacional apresentado não equivale a lucro líquido nem a dinheiro livre para levantamento pelo fundador. Impostos, taxas, custos, remuneração e obrigações contabilísticas devem ser considerados.

## 7. Limites da versão inicial

- O acesso aos jogos é gratuito.
- XP, níveis e pontos são virtuais e não têm valor monetário.
- Não existem depósitos, apostas, torneios pagos, levantamentos ou prémios em dinheiro.
- Não existe integração de pagamentos reais.
- Publicidade, Premium e compras digitais ainda não estão activados como fontes de receita.
- A versão PWA e notificações não estão concluídas.

Qualquer funcionalidade de dinheiro real, pagamento, prémio ou competição paga exige validação jurídica, regulatória, fiscal e do prestador de pagamentos aplicável em Angola antes de ser disponibilizada.

## 8. Verificação e publicação

O workflow `.github/workflows/ci.yml` executa:
1. Instalação de dependências.
2. Verificação TypeScript (`npx tsc --noEmit`).
3. Build de produção (`npm run build`).

A publicação ainda exige:
- Resultado verde do workflow com o código mais recente.
- Configuração das variáveis de ambiente no alojamento.
- Configuração de URLs de autenticação e redireccionamento no Supabase.
- Activação do fundador e teste de conta real.
- Testes completos de registo, confirmação de e-mail, três jogos, ranking, pedidos de parceria e painel.
- Revisão jurídica dos documentos e confirmação dos contactos oficiais.
- Ligação do repositório a um serviço de alojamento e configuração do domínio.

**Estado:** estrutura funcional e base de dados implementadas; a publicação e a validação integral em produção ainda não estão confirmadas.

---

**NOVARA PLAY — um produto da NOVARA ANGOLA.**
