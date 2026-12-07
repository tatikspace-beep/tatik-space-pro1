import type { AgeGroupId } from "./youngProfessionalsCurriculum";

type CodingActivityCopy = {
  title: string;
  goal: string;
  task: string;
  hint: string;
};

export const CODING_ACTIVITY_PT: Record<
  AgeGroupId,
  readonly CodingActivityCopy[]
> = {
  "5-7": [
    {
      title: "O robô das setas",
      goal: "Sequências e instruções",
      task: "Desenha uma grelha de 4 × 4 casas. Escolhe um boneco para ser o robô e outro brinquedo para ser a meta. Prepara setas para avançar, virar à direita e à esquerda; depois, constrói e testa um percurso.",
      hint: "Dá uma instrução de cada vez. Se o robô se enganar, muda apenas uma seta.",
    },
    {
      title: "O chão é lava",
      goal: "Planear e corrigir",
      task: "Observa a grelha com casas de lava. Programa um percurso seguro até à estrela; depois, experimenta outra sequência e corrige-a sem tocar na lava.",
      hint: "Segue a margem esquerda para cima e atravessa depois pela margem superior.",
    },
    {
      title: "Uma história em três instruções",
      goal: "Ordem das ações",
      task: "Escolhe uma personagem e conta o que acontece no início, a meio e no fim. Representa as três ações com desenhos ou blocos do ScratchJr.",
      hint: "Muda uma ação de lugar e verifica como a história se altera.",
    },
    {
      title: "A personagem movimenta-se",
      goal: "Evento de início e movimento",
      task: "No ScratchJr, escolhe um cenário e uma personagem. Adiciona um bloco de início e blocos de movimento para a aproximar de um objeto.",
      hint: "Começa com poucos passos e observa a posição final.",
    },
    {
      title: "Repete a dança",
      goal: "Repetição",
      task: "Cria uma dança com dois movimentos diferentes. Usa o bloco Repetir para executar a sequência três vezes e compara-a com a versão sem ciclo.",
      hint: "Coloca dentro de Repetir apenas os movimentos que queres repetir.",
    },
    {
      title: "A corrida das tartarugas",
      goal: "Comparar parâmetros",
      task: "Escolhe duas personagens e prepara uma corrida curta. Altera a distância que cada uma percorre e observa qual chega primeiro.",
      hint: "Muda apenas um número de cada vez para perceber o seu efeito.",
    },
    {
      title: "Grande, pequeno, invisível",
      goal: "Aspeto e sequência",
      task: "Altera o tamanho de uma personagem: pequeno, grande e novamente pequeno. Adiciona uma pausa entre as ações.",
      hint: "Confirma que a sequência começa do início sempre que é executada.",
    },
    {
      title: "Estrelas sonoras",
      goal: "Eventos ao toque",
      task: "Adiciona três estrelas à cena. Programa cada uma para reagir ao toque com um som ou movimento diferente.",
      hint: "Testa cada estrela separadamente antes de as experimentares em conjunto.",
    },
    {
      title: "Um encontro no espaço",
      goal: "Eventos e interação",
      task: "Faz um foguetão mover-se na direção de um planeta. Quando as personagens se encontrarem, faz o planeta rodar ou mostra uma mensagem.",
      hint: "Faz primeiro o encontro funcionar e só depois adiciona o efeito.",
    },
    {
      title: "A mensagem colorida",
      goal: "Comunicação entre personagens",
      task: "Faz uma personagem enviar uma mensagem colorida e programa uma segunda personagem para reagir quando a recebe.",
      hint: "O envio e a receção têm de usar a mesma cor.",
    },
    {
      title: "Uma porta, duas cenas",
      goal: "Sequência narrativa",
      task: "Cria duas páginas. Na primeira, a personagem chega a uma porta. Na segunda, entra numa divisão nova e cumprimenta alguém.",
      hint: "Decide primeiro o que tem de acontecer para passar à segunda página.",
    },
    {
      title: "A voz da personagem",
      goal: "Áudio e narração",
      task: "Grava uma frase curta para uma personagem e coloca-a no momento certo da história. Pede a um adulto que te ajude com as permissões do microfone.",
      hint: "Grava apenas uma frase simples; não digas o nome completo nem informações pessoais.",
    },
    {
      title: "Peixes em movimento",
      goal: "Ciclos contínuos",
      task: "Cria um aquário com dois peixes que se movem repetindo uma sequência. Adiciona uma forma simples de parar ou reiniciar a cena.",
      hint: "Usa um ciclo infinito apenas para uma ação que deva continuar.",
    },
    {
      title: "O labirinto simpático",
      goal: "Precisão e depuração",
      task: "Desenha um labirinto com poucos corredores. Programa a personagem para chegar à saída, testa o percurso e corrige os passos que a fazem embater numa parede.",
      hint: "Se ficar presa, volta ao último ponto correto e altera a instrução seguinte.",
    },
    {
      title: "Apanha a estrela",
      goal: "Criar uma regra de jogo",
      task: "Cria um jogo simples: a personagem move-se na direção de uma estrela e festeja quando lhe toca. Testa a regra várias vezes.",
      hint: "Cria uma regra de cada vez: movimento, encontro com a estrela e, por fim, festejo.",
    },
    {
      title: "Projeto: o meu jogo",
      goal: "Planear e testar",
      task: "Desenha um ecrã de jogo com uma personagem principal, uma meta e dois objetos. Constrói a cena, experimenta jogar e explica a um adulto como se ganha.",
      hint: "As crianças mais novas devem realizar esta atividade com um adulto.",
    },
  ],
  "8-10": [
    {
      title: "Explora as coordenadas",
      goal: "Coordenadas X e Y",
      task: "No Scratch, cria um sprite e coloca-o no centro e depois em cada um dos quatro cantos usando coordenadas. Identifica cada posição.",
      hint: "Altera uma coordenada de cada vez e observa em que direção o sprite se move.",
    },
    {
      title: "Uma animação fluida",
      goal: "Ciclos e trajes",
      task: "Alterna entre dois trajes de um sprite dentro de um ciclo e adiciona uma pausa curta. Ajusta o tempo até o movimento parecer natural.",
      hint: "Sem uma pausa, o ciclo pode ser demasiado rápido para se ver.",
    },
    {
      title: "Controlos do teclado",
      goal: "Eventos e entrada",
      task: "Cria uma personagem controlada pelas setas do teclado. Adiciona limites para que não saia do ecrã.",
      hint: "Testa primeiro uma direção e depois aplica a mesma ideia às restantes.",
    },
    {
      title: "A parede invisível",
      goal: "Condições",
      task: "Desenha um labirinto colorido. Se a personagem tocar numa parede, fá-la voltar ao ponto anterior ou ao ponto de partida.",
      hint: "Testa a deteção de colisões antes de terminares o labirinto.",
    },
    {
      title: "Um botão de efeitos",
      goal: "Eventos e aspeto",
      task: "Adiciona um botão que altera a cor e o tamanho de um sprite quando é clicado. Adiciona um segundo clique para repor o aspeto original.",
      hint: "Repõe os efeitos quando o projeto começa.",
    },
    {
      title: "A personagem faz uma pergunta",
      goal: "Entrada e respostas",
      task: "Faz a personagem perguntar qual é o animal preferido e usa a resposta para criar uma frase. Para testar, usa apenas respostas inventadas.",
      hint: "Não recolhas nomes reais, contactos ou informações pessoais.",
    },
    {
      title: "Pontos pela maçã",
      goal: "Variáveis",
      task: "Cria uma variável chamada Pontos que começa em zero e aumenta quando o jogador toca numa maçã. Adiciona um ecrã final quando chegar aos cinco pontos.",
      hint: "Repõe a pontuação quando o jogo recomeça.",
    },
    {
      title: "O temporizador do jogo",
      goal: "Tempo e condições",
      task: "Adiciona uma contagem decrescente de 30 segundos. Quando terminar, para o movimento e mostra a pontuação.",
      hint: "Inicia o temporizador no começo, não apenas quando aparece a mensagem final.",
    },
    {
      title: "Clones em queda",
      goal: "Repetição e objetos",
      task: "Faz aparecer cópias de pequenas estrelas no topo, a intervalos regulares. Elimina cada estrela quando chegar ao fundo.",
      hint: "Remove as cópias que já não estão visíveis para não encher o jogo.",
    },
    {
      title: "Um questionário com duas perguntas",
      goal: "Mensagens e condições",
      task: "Cria um questionário com duas perguntas de escolha múltipla. Mostra uma resposta diferente consoante a escolha esteja certa ou errada e atualiza a pontuação.",
      hint: "Inventa as perguntas e não peças informações pessoais ao jogador.",
    },
    {
      title: "Mensagens entre sprites",
      goal: "Coordenar eventos",
      task: "Faz um sprite enviar uma mensagem quando chega à meta; outro sprite deve reagir mostrando uma frase.",
      hint: "Usa nomes claros para as mensagens e confirma que o envio e a receção correspondem.",
    },
    {
      title: "Um som no momento certo",
      goal: "Eventos e sequência",
      task: "Adiciona um som no início e outro quando o jogo termina, mas nenhum durante o movimento. Confirma que os eventos são distintos.",
      hint: "Usa sons da biblioteca da aplicação ou gravações autorizadas por um adulto.",
    },
    {
      title: "O labirinto com níveis",
      goal: "Conceção modular",
      task: "Cria dois níveis com dificuldade crescente. Quando o jogador chegar à saída do primeiro, passa para o segundo.",
      hint: "Repõe a personagem na posição inicial em cada nível.",
    },
    {
      title: "Detetive de erros",
      goal: "Depuração",
      task: "Duplica um projeto pequeno e introduz um erro inofensivo, como uma pontuação que aumenta duas vezes. Encontra e corrige o bloco responsável.",
      hint: "Observa o comportamento, cria uma hipótese e testa uma alteração de cada vez.",
    },
    {
      title: "Projeto: apanha objetos",
      goal: "Combinar conceitos",
      task: "Constrói um jogo com controlos, objetos para recolher, pontuação e uma condição de fim. Escreve as regras e pede a alguém para o testar.",
      hint: "Cria primeiro a versão mínima funcional; adiciona efeitos só depois de as regras funcionarem.",
    },
    {
      title: "Projeto: versão 2",
      goal: "Testar e melhorar",
      task: "Pede a alguém para testar o jogo. Regista um problema observado, corrige-o e compara a primeira versão com a versão atualizada.",
      hint: "Pede opiniões sobre o jogo; não recolhas informações pessoais de quem o testa.",
    },
  ],
  "11-13": [
    {
      title: "Entrada e saída",
      goal: "Variáveis e conversões",
      task: "Escreve um programa Python que peça um número e mostre o dobro e o triplo. Gere a entrada numérica e testa também uma entrada inválida.",
      hint: "input() devolve texto: converte o valor e trata ValueError.",
    },
    {
      title: "Conversor de unidades",
      goal: "Operadores e funções",
      task: "Cria uma função para converter quilómetros em metros e outra para converter minutos em segundos. Adiciona três testes com resultados esperados.",
      hint: "Dá um nome descritivo a cada função e devolve o resultado.",
    },
    {
      title: "Turtle: polígonos",
      goal: "Ciclos e ângulos",
      task: "Usa turtle e um ciclo for para desenhar um triângulo, um quadrado e um hexágono. Reutiliza uma função que recebe o número de lados.",
      hint: "O ângulo exterior é 360 dividido pelo número de lados.",
    },
    {
      title: "Uma lista de compras inventada",
      goal: "Listas e indexação",
      task: "Cria uma lista de cinco produtos inventados. Adiciona um elemento, remove outro e mostra o primeiro e o último.",
      hint: "Verifica o tamanho da lista antes de aceder a um índice.",
    },
    {
      title: "Adivinha o número",
      goal: "Ciclos e condições",
      task: "Gera um número aleatório de 1 a 20 e pede tentativas até ser adivinhado. Indica se cada tentativa é demasiado alta ou baixa.",
      hint: "Limita o número de tentativas e usa uma mensagem de saída clara.",
    },
    {
      title: "Pedra, papel e tesoura",
      goal: "Escolhas e lógica",
      task: "Deixa o utilizador escolher uma jogada, gera a jogada do computador e determina se há empate ou quem ganha. Testa todas as combinações.",
      hint: "Verifica primeiro se há empate; depois trata as três condições de vitória.",
    },
    {
      title: "Uma função de contagem",
      goal: "Funções e agregações",
      task: "Escreve uma função que recebe uma lista de números e devolve o mínimo, o máximo e a média. Verifica listas vazias e valores decimais.",
      hint: "Evita dividir por zero quando a lista está vazia.",
    },
    {
      title: "Um dicionário de pontuações",
      goal: "Dicionários e atualizações",
      task: "Cria um dicionário com nomes inventados de equipas e as respetivas pontuações. Atualiza uma pontuação e mostra a equipa com mais pontos.",
      hint: "Usa nomes fictícios, não os nomes de colegas.",
    },
    {
      title: "Procura um elemento",
      goal: "Pesquisa linear",
      task: "Escreve uma função que procura um valor numa lista e devolve a posição ou uma mensagem se não o encontrar. Testa o primeiro, o último e um valor ausente.",
      hint: "Decide o que a função deve devolver antes de a escreveres.",
    },
    {
      title: "Ordena sem sort()",
      goal: "Algoritmos de ordenação",
      task: "Ordena uma lista curta de números com um método simples à tua escolha. Mostra a lista após cada passo para observares as alterações.",
      hint: "Usa poucos valores e regista a regra do algoritmo.",
    },
    {
      title: "Ler um CSV",
      goal: "Ficheiros e linhas estruturadas",
      task: "Cria manualmente um CSV com dados inventados sobre livros. Lê as linhas com o módulo csv do Python e mostra o título e o número de páginas. Não uses dados pessoais.",
      hint: 'Usa newline="" e o módulo csv em vez de separar manualmente o texto.',
    },
    {
      title: "Um pequeno questionário",
      goal: "Estruturas de dados e pontuação",
      task: "Guarda três perguntas numa lista de dicionários, mostra as opções e calcula a pontuação final. Adiciona uma explicação para a resposta correta.",
      hint: "Mantém separados o texto, as opções e a resposta esperada.",
    },
    {
      title: "Depurar com uma hipótese",
      goal: "Testes e depuração",
      task: "Escreve três testes simples para uma função que calcula a média. Introduz intencionalmente um erro de limite e corrige-o com base na mensagem do teste.",
      hint: "Reproduz o erro com o exemplo mais pequeno possível.",
    },
    {
      title: "Contador de palavras",
      goal: "Cadeias de texto e dicionários",
      task: "Analisa uma frase inventada, normaliza maiúsculas e pontuação e conta quantas vezes aparece cada palavra.",
      hint: "Não introduzas textos privados nem copies mensagens de outras pessoas.",
    },
    {
      title: "Projeto: aventura com escolhas",
      goal: "Combinar um programa",
      task: "Cria uma história de texto com três escolhas, um inventário e pelo menos dois finais. Desenha o diagrama das escolhas antes de programar.",
      hint: "Usa funções pequenas para as cenas e confirma que cada escolha pode chegar a um final.",
    },
    {
      title: "Projeto: melhorar o código",
      goal: "Refatorização e apresentação",
      task: "Organiza a aventura em funções, adiciona instruções e testa todos os percursos. Apresenta uma decisão de conceção e um erro que corrigiste.",
      hint: "Guarda uma cópia funcional antes de alterares o código.",
    },
  ],
  "14-17": [
    {
      title: "Python: tipos e conversões",
      goal: "Tipos, entrada e validação",
      task: "Escreve uma ferramenta de linha de comandos para converter unidades de medida. Valida entradas não numéricas e fora do intervalo; separa a conversão da interface em funções.",
      hint: "As funções de conversão devem ser puras e ter testes independentes.",
    },
    {
      title: "Funções com contrato",
      goal: "Interfaces e testes",
      task: "Implementa funções para calcular a média e a mediana. Define o comportamento para entradas vazias, decimais e inválidas; depois, adiciona testes unitários.",
      hint: "Torna explícitos os pré-requisitos, o tipo devolvido e as possíveis exceções.",
    },
    {
      title: "Coleções e complexidade",
      goal: "Listas, tuplos e dicionários",
      task: "Resolve o mesmo problema de contagem com uma lista e um dicionário. Compara a legibilidade e o trabalho necessário usando conjuntos de dados sintéticos cada vez maiores.",
      hint: "Escolhe a estrutura de acordo com as operações mais frequentes do programa.",
    },
    {
      title: "Analisador de texto",
      goal: "Cadeias de texto e entrada não fiável",
      task: "Cria um analisador para linhas num formato definido por ti. Gere linhas incompletas, espaços e separadores inesperados sem interromper o programa inteiro.",
      hint: "Valida cada campo antes de o usares e devolve erros compreensíveis.",
    },
    {
      title: "Pesquisa e ordenação",
      goal: "Algoritmos e complexidade",
      task: "Implementa pesquisa linear e binária em dados ordenados. Verifica entradas vazias, valores ausentes e duplicados; compara o número de comparações.",
      hint: "A pesquisa binária exige que os dados já estejam ordenados.",
    },
    {
      title: "Ler e escrever CSV",
      goal: "Entrada e saída de ficheiros robusta",
      task: "Lê um CSV sintético, valida os cabeçalhos e os valores, calcula um resumo e guarda-o num ficheiro novo. Não substituas o original.",
      hint: "Usa pathlib e csv; trata ficheiros em falta e linhas malformadas.",
    },
    {
      title: "Tratar erros com clareza",
      goal: "Exceções e registos",
      task: "Trata explicitamente ficheiros em falta, formatos incorretos e entradas inválidas. Regista uma mensagem útil sem ocultar exceções inesperadas.",
      hint: "Não uses um except geral que transforme qualquer erro num sucesso.",
    },
    {
      title: "Módulos e pacotes",
      goal: "Organizar o código",
      task: "Divide um programa pequeno em módulos de lógica, entrada e saída e interface de linha de comandos. Define um ponto de entrada e verifica as importações a partir da pasta do projeto.",
      hint: "Evita executar operações ou ler ficheiros durante uma importação.",
    },
    {
      title: "Classes com responsabilidades",
      goal: "Programação orientada a objetos essencial",
      task: "Modela uma biblioteca imaginária com as classes Book e Catalog. Adiciona pesquisa e empréstimos; depois, testa livros disponíveis e já emprestados.",
      hint: "Usa objetos apenas quando simplificam o estado e o comportamento; evita classes decorativas.",
    },
    {
      title: "Testes automatizados",
      goal: "Testes unitários e casos limite",
      task: "Escreve testes pytest para uma função que normaliza dados. Inclui valores válidos, vazios e malformados, cada um com um resultado esperado.",
      hint: "Um teste deve verificar o comportamento observável, não os detalhes internos.",
    },
    {
      title: "Usar uma API pública em segurança",
      goal: "HTTP e JSON",
      task: "Consulta um endpoint público documentado, valida o estado e o esquema da resposta e mostra apenas campos não pessoais. Respeita os limites e os termos do serviço.",
      hint: "Não coloques chaves secretas no código nem envies dados pessoais; pede supervisão a um adulto.",
    },
    {
      title: "Pedidos resilientes",
      goal: "Tempos limite e respostas falhadas",
      task: "Adiciona tempos limite, tratamento de estados HTTP e validação de campos a um cliente educativo. Testa uma resposta vazia e um pedido inacessível.",
      hint: "Não repitas pedidos sem limite nem ignores erros de rede.",
    },
    {
      title: "SQL parametrizado",
      goal: "Consultas e segurança dos dados",
      task: "Cria uma base de dados SQLite local com dados inventados. Escreve consultas SELECT e filtros com parâmetros e verifica os resultados com testes.",
      hint: "Não construas consultas concatenando valores fornecidos por um utilizador.",
    },
    {
      title: "Uma pequena ferramenta de linha de comandos",
      goal: "Argumentos e facilidade de utilização",
      task: "Cria uma ferramenta que aceite o caminho de um CSV e a coluna a analisar. Mostra a ajuda, valida os argumentos e devolve códigos de saída adequados.",
      hint: "Usa argparse e mensagens curtas; não mostres o conjunto de dados completo.",
    },
    {
      title: "Projeto: analisador local de dados",
      goal: "Conceção de ponta a ponta",
      task: "Cria uma ferramenta que lê um CSV sintético, valida os dados, calcula estatísticas e guarda resultados e um gráfico. Documenta a configuração e as limitações.",
      hint: "Mantém a entrada, os cálculos e a saída separados e testa as transformações.",
    },
    {
      title: "Projeto: revisão profissional",
      goal: "Qualidade, documentação e demonstração",
      task: "Revê o projeto: adiciona um README, testes para casos limite e um exemplo reproduzível. Apresenta as decisões técnicas e uma limitação ainda por resolver.",
      hint: "Usa apenas dados fictícios ou dados públicos com uma licença verificada.",
    },
  ],
};
