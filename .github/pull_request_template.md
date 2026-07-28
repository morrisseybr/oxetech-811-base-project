# Diagnóstico

Durante a análise do projeto, foram identificados alguns pontos que dificultavam a manutenção, reutilização e evolução do código. Os principais problemas encontrados foram:

* Presença de **Magic Numbers** e **Magic Strings** na função `calculatePriority`.
* Endpoints concentrando regras de negócio, violando o **Princípio da Responsabilidade Única (Single Responsibility Principle - SRP)**.
* Métodos longos (*Long Function*), dificultando a leitura e a manutenção.
* Duplicação da lógica de acesso ao banco de dados (`readDatabase` e `writeDatabase`) em diferentes arquivos.
* Acoplamento entre as rotas e as regras de negócio, reduzindo a reutilização do código.

# Mudanças realizadas

* Refatoração dos **Magic Numbers** na função `calculatePriority`.
* Refatoração das **Magic Strings** na função `calculatePriority`.
* Extração da lógica do endpoint `GET /tickets` para o caso de uso `listTickets`.
* Extração da lógica do endpoint `GET /tickets/:id` para o caso de uso `getTicket`.
* Extração da lógica do endpoint `POST /tickets` para o caso de uso `createTicket`.
* Extração da lógica do endpoint `PATCH /tickets/:id/status` para o caso de uso `updateTicket`.
* Extração da lógica do endpoint `POST /tickets/:id/comments` para o caso de uso `createComment`.
* Extração da lógica do endpoint `GET /tickets/summary` para o caso de uso `getSummary`.
* Centralização do acesso ao banco de dados através do `ticket-repository`, eliminando duplicação de código.
* Organização do projeto em camadas (`routes`, `service`, `repository` e `utils`), promovendo melhor separação de responsabilidades.

# Conceitos aplicados

* **Clean Code**, para melhorar a legibilidade e a organização do código.
* **SOLID**
* Identificação e remoção de **Code Smells**, como *Long Function*, *Magic Numbers*, *Magic Strings* e duplicação de código (*Duplicate Code*).
* Introdução de uma arquitetura em camadas, separando responsabilidades entre rotas, serviços, repositórios e utilitários.

# Evidências de funcionamento

* Testes manuais de todos os endpoints após cada etapa da refatoração.
* Verificação da persistência correta dos dados no arquivo `db.json`.
* Validação do comportamento das regras de negócio após a extração para a camada de serviços.

# Limitações conhecidas

* O projeto ainda utiliza armazenamento em arquivo JSON, não possuindo um banco de dados relacional.

