Nome: Gustavo Assis

<h1>Instruções para executar o sistema:</h1>

Pré-requisitos:

Node.js (versão 18 ou superior)

.NET SDK (versão 7 ou superior)

npm

Back-end (.NET):

Acesse a pasta do backend:
cd StudentSystem.Api

Execute a aplicação:
dotnet run

Olhe onde sua aplicação está disponível

Confere se está on:
http://localhost:XXXX/swagger

Front-end (React):

Acesse a pasta do frontend:
cd student-system-front

Instale as dependências:
npm install

Execute o projeto:
npm run dev

Entre em:
http://localhost:5173

<H1>Lista de premissas assumidas:</H1>

Parto do princípio de que cada aluno está obrigatoriamente matriculado nas cinco disciplinas, conforme descrito no enunciado: “Cada aluno tem uma nota para cada uma das cinco disciplinas que Carlos ensina”.

Assumo que a frequência é global por aluno, pois nos exemplos de entrada fornecidos (ex.: João 7 8 6 9 10 80%) há apenas uma porcentagem de presença associada a cada aluno. Sendo assim, o professor já deve entrar com porcentagem final de frequência.

<H1>Decisões de projeto:</H1>

O front-end foi desenvolvido em React, conforme sugerido na descrição do desafio.

O back-end foi desenvolvido em .NET, alinhado com a vaga.

Não utilizei banco de dados, só armazenei os dados em memória, para facilitar.

A API conta com os end-points: 

Listagem de alunos

Média da turma

Alunos acima da média

Alunos com frequência abaixo de 75%

<h1 >O que mais você achar importante compartilhar sobre o projeto: </h1>
Esse é um projeto simples, mas que resolve um problema cotidiano e de grande importância, já que pode agilizar e aumentar a confiabilidade do lançamento das notas por parte dos professores, podendo assim ser utilizado em grandes instituições. No entanto, esse projeto em específico dispõe de diversas melhorias possíveis. Uma delas é converter a lista de presenças do professor para porcentagem (é dito que o professor tem "registro de presença para cada aula.", ou seja, o sistema podia receber esse "array" de presenças e gerar a porcentagem de forma automática, evitando trabalho manual do professor). A segunda melhoria seria mostrar a porcetagem de presença por matéria, e não global, de forma a permitir que o professor identifique qual matéria que cada um tem dificuldade e dar mais atenção naquele ponto. A terceira melhoria seria poder escolher quais matérias cada aluno está fazendo, já que podemos pensar na possibilidade de que alguns alunos façam somente algumas matérias, e não as 5 dele por exemplo.
