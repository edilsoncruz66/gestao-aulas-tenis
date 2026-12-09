# Gestão de Aulas de Tênis — Secretaria do Tênis

Aplicativo web da Secretaria do Tênis: cadastros, grade semanal (segunda a sexta), lista de espera, cancelamento por chuva com créditos de reposição (máximo de 5) e agendamento de reposições.

É um site simples (HTML e JavaScript, sem instalação). Os dados e o login ficam no **Firebase**, um serviço do Google com plano gratuito que cobre com folga o uso da Secretaria.

## Arquivos

| Arquivo | Para que serve |
|---|---|
| `index.html` | O aplicativo inteiro (telas e regras). |
| `firebase-app.js` | Liga o app ao login e ao banco do Firebase. Não precisa mexer. |
| `config.js` | **Você preenche** com os dados do seu projeto Firebase (passo 3). |
| `firestore.rules` | Regras de segurança: só os e-mails da Secretaria acessam os dados (passo 5). |
| `logo.jpg` | Logo exibida no menu e na tela de entrada. Troque pelo arquivo que quiser, com o mesmo nome. |

## Passo a passo (uma vez só, cerca de 20 minutos)

### 1. Criar o projeto no Firebase
1. Entre em https://console.firebase.google.com com uma conta Google do departamento.
2. Clique em **Criar projeto**, dê um nome (ex.: `tenis-secretaria`) e conclua. O Google Analytics pode ficar desligado.

### 2. Ligar o banco de dados
1. No menu, abra **Firestore Database** e clique em **Criar banco de dados**.
2. Escolha a região **southamerica-east1 (São Paulo)** e o **modo de produção**.

### 3. Registrar o site e preencher o `config.js`
1. Na página inicial do projeto, clique no ícone **</>** (Web) para adicionar um app da Web. Não marque o Firebase Hosting.
2. O Firebase mostra um bloco `firebaseConfig` com `apiKey`, `authDomain`, `projectId`, etc.
3. Abra o `config.js` (no GitHub: abra o arquivo e clique no lápis para editar), troque cada `COLE_AQUI` pelo valor correspondente e salve (**Commit changes**).

Esses valores não são senha: identificam o projeto. Quem protege os dados são o login e as regras do passo 5.

### 4. Ligar o login e criar as contas da Secretaria
1. Abra **Authentication** › **Começar** › **E-mail/senha** › ative e salve.
2. Na aba **Usuários**, clique em **Adicionar usuário** para cada pessoa da Secretaria (e-mail e senha inicial).
3. Em **Authentication › Configurações › Ações do usuário**, desmarque **Ativar criação (inscrição)**, para ninguém conseguir criar conta sozinho.

### 5. Colar as regras de segurança
1. Abra **Firestore Database › Regras**.
2. Apague o conteúdo e cole o arquivo `firestore.rules` deste repositório.
3. Troque os e-mails de exemplo pelos e-mails das contas criadas no passo 4 (em minúsculas) e clique em **Publicar**.

Para dar ou tirar acesso de alguém no futuro: crie ou apague o usuário no passo 4 e edite a lista de e-mails nas regras.

### 6. Publicar o site (Netlify, gratuito)
1. Entre em https://app.netlify.com com sua conta do GitHub.
2. **Add new site › Import an existing project › GitHub** e escolha este repositório. Pode deixar todos os campos de build vazios. Clique em **Deploy**.
3. O Netlify dá um endereço como `https://nome-qualquer.netlify.app`. Em **Site configuration › Change site name** você escolhe um nome melhor. Também é possível usar um domínio próprio do clube em **Domain management**.
4. Volte ao Firebase: **Authentication › Configurações › Domínios autorizados › Adicionar domínio** e cole o endereço do site (sem `https://`).

A partir daí, toda alteração salva neste repositório é publicada sozinha pelo Netlify em cerca de um minuto.

> Outras hospedagens também servem (Vercel, Cloudflare Pages, Firebase Hosting, ou o servidor do próprio clube): basta servir estes arquivos como site estático e autorizar o domínio no passo 6.4. O GitHub Pages só publica repositórios privados em planos pagos do GitHub.

### 7. Primeiro uso
1. Abra o site e entre com uma das contas da Secretaria.
2. Em **Tipos de aula**, clique em **Cadastrar os 6 tipos de aula padrão**.
3. Cadastre **Horários base**, **Quadras**, **Professores** e **Alunos** (há importação colando linhas da planilha).
4. Monte as turmas na **Grade semanal**.

## Regras do sistema
Estão na tela **Regras do sistema** do aplicativo. Resumo: aulas só de segunda a sexta nos horários cadastrados; sem choque de quadra ou professor; chuva dá +1 crédito por aluno, com teto de 5 (quem está em 5 fica em 5 e aparece em aviso); o crédito é descontado ao agendar a reposição e devolvido se ela for cancelada antes da data.

## Cópia de segurança
No Firebase, os dados ficam guardados pelo Google. Para backups periódicos, veja **Firestore › Recuperação de desastres** (exportações agendadas, recurso pago por uso) ou peça uma rotina de exportação.

## Privacidade (LGPD)
O app guarda nome, telefone, e-mail e data de nascimento de alunos, inclusive menores. Mantenha a lista de e-mails das regras restrita à Secretaria e remova o acesso de quem sair da equipe.
