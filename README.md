# 🧩 DI Container - Implementação Simples

Uma implementação educacional de um **Container de Injeção de Dependências (DI Container)** em JavaScript puro, demonstrando os conceitos fundamentais de IoC (Inversion of Control) e Dependency Injection.

## 📋 Índice

- [Sobre o Projeto](#sobre-o-projeto)
- [Conceitos Implementados](#conceitos-implementados)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Como Funciona](#como-funciona)
- [Instalação e Uso](#instalação-e-uso)
- [Endpoints da API](#endpoints-da-api)
- [Exemplos de Uso](#exemplos-de-uso)
- [Padrões e Boas Práticas](#padrões-e-boas-práticas)

## 🎯 Sobre o Projeto
Este projeto demonstra a criação de um **Container de Injeção de Dependências** do zero, sem usar bibliotecas externas. O objetivo é entender como frameworks como NestJS, Angular ou Spring Boot gerenciam dependências internamente — e também como uma biblioteca leve como o **tsyringe** implementa e abstrai esses mesmos conceitos na prática.

### Principais Características

✅ **Registro de Dependências**: Classes podem ser registradas no container  
✅ **Resolução Automática**: O container resolve dependências automaticamente  
✅ **Singleton vs Transient**: Suporte para diferentes escopos de instância  
✅ **Injeção por Construtor**: Dependências são injetadas via construtor  
✅ **API HTTP de Demonstração**: Servidor HTTP para testar o container  

## 🧠 Conceitos Implementados

### 1. Container de DI

A classe `Container` é o núcleo do sistema:

```javascript
class Container {
  register(token, { singleton = false })  // Registra uma classe
  resolve(token)                          // Resolve e cria instâncias
  createInstance(ClassRef)                // Cria instância com dependências
  listRegistrations()                     // Lista todas as classes registradas
}
```

### 2. Singleton Pattern

Classes registradas como **singleton** são instanciadas apenas uma vez:

```javascript
container.register(Logger, { singleton: true });
```

Toda vez que você resolver `Logger`, receberá a **mesma instância**.

### 3. Transient Pattern

Classes registradas como **transient** são instanciadas a cada resolução:

```javascript
container.register(TransientProbe, { singleton: false });
```

Cada resolução cria uma **nova instância**.

### 4. Declaração de Dependências

As classes declaram suas dependências através da propriedade estática `deps`:

```javascript
class ListUsersUseCase {
  static deps = [UserRepository, Logger]
  
  constructor(userRepository, logger) {
    this.userRepository = userRepository
    this.logger = logger
  }
}
```

## 📁 Estrutura do Projeto

```
.
├── index.js                          # Ponto de entrada da aplicação
├── application/
│   ├── repositories/
│   │   ├── user.repository.js        # Repositório de usuários
│   │   └── transient.probe.repository.js  # Classe para testar transient
│   └── usecases/
│       └── list-users.js             # Caso de uso para listar usuários
├── http/
│   ├── index.js                      # Exporta controllers
│   ├── registrations.js              # Controller para listar registros
│   ├── di-check.js                   # Controller para verificar DI
│   └── users.js                      # Controller de usuários
└── infra/
    ├── logger.js                     # Serviço de logging
    ├── decorators/
    │   ├── injectable-decorator.js   # Decorator @Injectable (futuro)
    │   └── inject-decorator.js       # Decorator @Inject (futuro)
    └── di/
        ├── container.js              # Implementação do Container
        └── register-global-container.js  # Registro global de dependências
```

## ⚙️ Como Funciona

### 1. Registro das Dependências

No arquivo [register-global-container.js](infra/di/register-global-container.js), todas as classes são registradas:

```javascript
const container = new Container()

container.register(Logger, { singleton: true })
container.register(ListUsersUseCase, { singleton: true })
container.register(UserRepository, { singleton: true })
container.register(TransientProbe, { singleton: false })
```

### 2. Resolução de Dependências

Quando você resolve uma classe, o container:

1. Busca a entrada no registro
2. Verifica se é singleton e já foi instanciada
3. Lê a propriedade `deps` da classe
4. Resolve recursivamente cada dependência
5. Cria a instância injetando as dependências no construtor

```javascript
const useCase = container.resolve(ListUsersUseCase)
// Container automaticamente injeta UserRepository e Logger
```

### 3. Fluxo de Execução

```
Cliente solicita ListUsersUseCase
    ↓
Container verifica deps: [UserRepository, Logger]
    ↓
Container resolve UserRepository
    ↓
Container resolve Logger
    ↓
Container cria ListUsersUseCase(userRepository, logger)
    ↓
Retorna instância pronta para uso
```

## 🚀 Instalação e Uso

### Pré-requisitos

- Node.js 14+ (com suporte a ES Modules)

### Executando o Projeto

1. Clone o repositório:
```bash
git clone <url-do-repositorio>
cd DI-container-simple-implement
```

2. Inicie o servidor:
```bash
node index.js
```

3. O servidor estará rodando em `http://127.0.0.1:3000`

## 🌐 Endpoints da API

### GET `/users`
Lista todos os usuários usando o caso de uso injetado.

**Resposta:**
```json
{
  "users": ["Anderson", "Renato", "Maria"]
}
```

### GET `/di-check`
Verifica o funcionamento do container de DI, testando:
- Singleton pattern
- Transient pattern
- Injeção de dependências

**Resposta:**
```json
{
  "allOk": true,
  "singletonChecks": {
    "Logger": true,
    "UserRepository": true,
    "ListUsersUseCase": true
  },
  "wiringChecks": {
    "useCaseHasLogger": true,
    "useCaseHasRepository": true
  },
  "transientChecks": {
    "TransientProbe": true
  },
  "transientProof": {
    "ids": ["uuid-1", "uuid-2"],
    "sameInstance": false
  },
  "sampleRun": {
    "users": ["Anderson", "Renato", "Maria"]
  }
}
```

### GET `/di-registrations`
Lista todas as classes registradas no container.

**Resposta:**
```json
{
  "count": 4,
  "registrations": [
    {
      "tokenName": "Logger",
      "useClassName": "Logger",
      "singleton": true,
      "instantiatedSingleton": false
    },
    {
      "tokenName": "ListUsersUseCase",
      "useClassName": "ListUsersUseCase",
      "singleton": true,
      "instantiatedSingleton": false
    }
  ]
}
```

## 💡 Exemplos de Uso

### Criando uma Nova Classe com Dependências

```javascript
// 1. Crie sua classe
export class SendEmailUseCase {
  static deps = [Logger, EmailService]  // Declare as dependências
  
  constructor(logger, emailService) {
    this.logger = logger
    this.emailService = emailService
  }
  
  execute(to, subject, body) {
    this.logger.log(`Sending email to ${to}`)
    return this.emailService.send(to, subject, body)
  }
}

// 2. Registre no container
container.register(EmailService, { singleton: true })
container.register(SendEmailUseCase, { singleton: true })

// 3. Use a classe
const useCase = container.resolve(SendEmailUseCase)
useCase.execute('user@example.com', 'Hello', 'World')
```

### Testando Singleton vs Transient

```javascript
// Singleton - sempre a mesma instância
const logger1 = container.resolve(Logger)
const logger2 = container.resolve(Logger)
console.log(logger1 === logger2)  // true

// Transient - sempre uma nova instância
const probe1 = container.resolve(TransientProbe)
const probe2 = container.resolve(TransientProbe)
console.log(probe1 === probe2)    // false
```

## 🏗️ Padrões e Boas Práticas

### Arquitetura em Camadas

O projeto segue uma arquitetura limpa:

- **application/**: Lógica de negócio (use cases, repositories)
- **http/**: Camada de apresentação (controllers)
- **infra/**: Infraestrutura (logger, container DI)

### Inversão de Controle (IoC)

As classes não criam suas próprias dependências:

❌ **Sem DI:**
```javascript
class ListUsersUseCase {
  constructor() {
    this.userRepository = new UserRepository()  // Acoplamento forte
    this.logger = new Logger()
  }
}
```

✅ **Com DI:**
```javascript
class ListUsersUseCase {
  static deps = [UserRepository, Logger]
  
  constructor(userRepository, logger) {  // Dependências injetadas
    this.userRepository = userRepository
    this.logger = logger
  }
}
```

### Princípio da Responsabilidade Única

- `Container`: Gerencia registro e resolução
- `Logger`: Apenas logging
- `UserRepository`: Apenas acesso a dados
- `ListUsersUseCase`: Apenas lógica de negócio

## 🎓 Aprendizados

Este projeto demonstra:

1. Como implementar um container de DI do zero
2. Diferença entre Singleton e Transient
3. Resolução automática de dependências
4. Inversão de controle na prática
5. Como frameworks e bibliotecas modernas gerenciam dependências

## 📝 Licença

Este é um projeto de estudo de código aberto.

## 🤝 Contribuições

Contribuições são bem-vindas! Sinta-se à vontade para abrir issues ou pull requests.

---
