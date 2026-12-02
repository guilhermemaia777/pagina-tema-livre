# Fã-clube Batman

- **Tema:** Batman
- **Estudante:** Guilherme Maia
- **Turma:** TDSEM25M1
- **Unidade curricular:** Programação de Aplicativos
- **Docente:** Ewerton de Oliveira Cercal

## Descrição

Página única de fã sobre o Batman, feita com HTML, CSS e JavaScript. Ela apresenta quem é o herói, conta a história do personagem, sugere uma ordem de filmes para começar e mostra o que torna Gotham marcante. No final, tem uma calculadora: a pessoa digita o ano em que nasceu e a página mostra quantos anos o Batman já tinha nessa época (ele estreou em 1939).

## Como abrir

1. Baixe ou clone o repositório.
2. Abra o arquivo `index.html` com dois cliques, ou arraste-o para uma janela do navegador.
3. Use o menu no topo para ir até cada seção.

## Estrutura de pastas

| Caminho | O que tem |
| --- | --- |
| `index.html` | A página, com todo o conteúdo e o formulário. |
| `css/style.css` | Cores, layout e a versão para celular (comentado). |
| `js/script.js` | Validação do formulário e cálculo da idade do Batman (comentado). |
| `img/` | Imagens usadas na página. |
| `README.md` | Este arquivo. |

## Como o formulário funciona

1. O `script.js` escuta o envio do formulário (`submit`) e usa `preventDefault()` para a página não recarregar.
2. Ele lê o ano digitado e confere se o campo está vazio, se é um número inteiro e se está entre 1900 e o ano atual.
3. Se algo estiver errado, o erro é tratado com `try/catch` e a mensagem aparece na página em vermelho, sem travar nada.
4. Se o ano for válido, a página calcula `ano de nascimento - 1939` e mostra o resultado em amarelo.
5. O parágrafo do resultado tem `aria-live="polite"`, para leitores de tela anunciarem a mensagem.

## Testes do formulário

Testes feitos no navegador, digitando cada valor e clicando em "Calcular":

| Valor digitado | Resultado esperado | Mensagem mostrada | Passou? |
| --- | --- | --- | --- |
| (campo vazio) | Erro | Digite o ano em que você nasceu. | Sim |
| `2008.5` | Erro | Digite um ano válido, só com números (ex.: 2008). | Sim |
| `3000` | Erro | Digite um ano entre 1900 e 2026. | Sim |
| `1800` | Erro | Digite um ano entre 1900 e 2026. | Sim |
| `1920` | Aviso | Quando você nasceu, o Batman ainda não existia! Ele só estreou em 1939. | Sim |
| `1939` | Resultado | Você nasceu no mesmo ano em que o Batman estreou! | Sim |
| `2008` | Resultado | Quando você nasceu, o Batman já tinha 69 anos de história! | Sim |

Depois de cada erro, foi possível digitar outro valor e calcular de novo: a página continuou funcionando.

## Responsividade

Em telas de até 600px (celular), o menu fica um link embaixo do outro, o título diminui, as margens ficam menores e os itens do formulário passam para a linha de baixo quando não cabem. As imagens nunca ficam mais largas que a tela.

## Imagens

Todas as imagens ficam na pasta `img` e foram encontradas no Google Imagens:

| Arquivo | Fonte | Licença |
| --- | --- | --- |
| `simbolo-batman.png` | Símbolo do Batman da trilogia *O Cavaleiro das Trevas*, encontrado no Google Imagens. A cor foi trocada de preto para amarelo (com ajuda de IA) para aparecer no cabeçalho escuro. | Direitos da Warner Bros. / DC Comics, usada apenas para fins educacionais |
| `bat-sinal.png` | Cena de *Batman: A Série Animada* (1992), encontrada no Google Imagens | Direitos da Warner Bros. / DC Comics, usada apenas para fins educacionais |
| `asilo-arkham.png` | Imagem do portão do Asilo Arkham, encontrada no Google Imagens | Direitos da Warner Bros. / DC Comics, usada apenas para fins educacionais |

O personagem Batman é marca registrada da DC Comics. Este é um trabalho escolar sem fins comerciais.

## Uso de Inteligência Artificial

Usei o Claude (IA da Anthropic) como apoio neste trabalho:

- para me guiar passo a passo na organização das pastas e nos commits;
- para escrever o código do formulário, do `script.js` e de parte do `style.css`, com os comentários que explicam cada parte;
- para trocar a cor do símbolo do Batman para amarelo;
- para montar este README.

Os textos pessoais da página (como conheci o Batman e qual é o meu filme favorito), a escolha do tema, das imagens e da ideia do formulário são meus. Todos os commits foram feitos por mim, e testei cada etapa no navegador antes de enviar.

## Dificuldades encontradas

- **Símbolo invisível:** o símbolo do Batman que escolhi era preto, e o cabeçalho da página também é preto, então ele não aparecia. Resolvi trocando a cor do símbolo para amarelo, a mesma cor do título.
- **Imagem quebrada:** depois de trocar o símbolo, a imagem apareceu quebrada porque o `index.html` ainda apontava para o arquivo antigo, que tinha sido apagado. Resolvi mudando o `src` da imagem para o arquivo novo e salvando o arquivo.
- **Botão sem resposta:** quando coloquei o formulário, o botão não mostrava nada. Era porque o `script.js` ainda estava vazio; depois de escrever o script, o cálculo passou a funcionar.
