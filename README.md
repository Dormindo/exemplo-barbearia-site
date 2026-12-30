# Navalha & Estilo — Site de Barbearia (Projeto Demonstrativo)

> ⚠️ **Projeto demonstrativo e fictício**, criado apenas como exemplo de portfólio.
> A barbearia, a equipe, os preços, os horários e o endereço são inventados.
> Nenhum dado real é coletado e nenhum agendamento de verdade é feito.

Site institucional de uma página (one page) para uma barbearia fictícia, feito com
HTML, CSS e JavaScript puros — sem frameworks, sem dependências externas e sem
imagens de terceiros (os visuais são CSS, emojis e SVG inline).

## Funcionalidades

- **Aviso visível de demonstração** no topo da página.
- **Hero** com chamada principal, botões de ação e ilustração em SVG inline
  (poste de barbeiro estilizado).
- **Serviços** com descrição, duração e preços fictícios em cards.
- **Horários de funcionamento** fictícios em tabela acessível, com endereço de exemplo.
- **Equipe fictícia** com avatares de iniciais gerados em CSS (sem fotos).
- **Formulário de agendamento demonstrativo**:
  - valida nome, serviço, data (não aceita datas passadas) e horário;
  - mostra erros por campo, com foco no primeiro campo inválido;
  - monta uma mensagem de texto pronta e exibe a pré-visualização;
  - gera um link `wa.me` com a mensagem codificada, apontando para o número
    **placeholder** `5500000000000`.
- **Botão flutuante de WhatsApp** (também com o número placeholder).
- **Menu mobile** com botão hambúrguer (`aria-expanded`/`aria-controls`).
- **Responsivo**: layout se adapta a celular, tablet e desktop.
- **Acessível**: link "pular para o conteúdo", rótulos em todos os campos,
  `aria-live` para o retorno do formulário, foco visível, contraste alto e
  respeito a `prefers-reduced-motion`.

## Tecnologias

- HTML5 semântico
- CSS3 puro (Grid, Flexbox, variáveis CSS, media queries)
- JavaScript puro (ES6+, sem bibliotecas)

## Como rodar

Não precisa instalar nada. Escolha uma opção:

1. **Abrir direto**: dê dois cliques no `index.html` (ou abra o arquivo no navegador).
2. **Servidor local** (recomendado, simula melhor o ambiente real):

   ```bash
   # na pasta do projeto
   python3 -m http.server 8000
   # depois acesse http://localhost:8000
   ```

## Estrutura

```
exemplo-barbearia-site/
├── index.html   # Estrutura e conteúdo da página
├── style.css    # Estilos, responsividade e acessibilidade visual
├── script.js    # Menu mobile + validação e montagem da mensagem
└── README.md    # Este arquivo
```

## O que um cliente real trocaria

Para virar o site de uma barbearia de verdade, seria preciso substituir:

- **Nome e identidade visual**: nome real, logo e cores da marca.
- **Número de WhatsApp**: trocar o placeholder `5500000000000` (no botão flutuante
  do `index.html` e na constante `WHATSAPP_PLACEHOLDER` do `script.js`) pelo número
  real com DDI + DDD.
- **Serviços e preços**: lista, durações e valores reais (no HTML e nas opções do
  formulário).
- **Horários e endereço**: funcionamento real, endereço verdadeiro e, se quiser,
  um mapa incorporado.
- **Equipe**: nomes, especialidades e fotos reais dos barbeiros (com autorização).
- **Aviso de demonstração**: remover a faixa do topo e os textos que indicam
  conteúdo fictício.
- **Agendamento**: se quiser confirmar horários de verdade (evitar conflitos),
  integrar com uma agenda/sistema de agendamento; hoje o formulário só monta a
  mensagem para o WhatsApp.
- **Extras opcionais**: domínio próprio, hospedagem, fotos reais do espaço,
  avaliações de clientes, redes sociais e métricas de acesso.
