# 💡 Luminária PC

> Transforme seu monitor em uma fonte de luz profissional e elegante.

Luminária PC é um applet desktop moderno e cross-platform projetado para transformar sua tela em uma "softbox" ou luminária de ambiente. Com uma interface **glassmorphic** de alta qualidade, você pode controlar a intensidade e a temperatura da cor do seu monitor para melhorar sua produtividade ou relaxar à noite.

![Luminária PC Hero](public/images/hero.png)

## ✨ Funcionalidades

- **Controle Total**: Ajuste fino de intensidade (0-100%) e temperatura de cor (1000K a 10000K).
- **Interface Applet**: Uma janela flutuante sempre no topo, minimalista e elegante.
- **Overlay Inteligente**: Uma camada de luz que cobre toda a tela sem bloquear seus cliques ou janelas.
- **Presets Rápidos**:
  - 🖥️ **Focus**: Luz branca equilibrada para trabalho.
  - ☕ **Relax**: Luz âmbar suave para descanso.
  - 🌙 **Noite**: Luz quente ultra-suave para reduzir o cansaço visual.
  - ⚡ **Boost**: Luz fria intensa para despertar.
- **Performance**: Construído com Electron e React para ser leve e fluido.

## 🚀 Tecnologias Utilizadas

- **Electron**: Para integração nativa com o sistema desktop.
- **React**: Para uma UI reativa e moderna.
- **Vite**: Para builds ultra-rápidos.
- **Framer Motion**: Para animações suaves e premium.
- **Lucide React**: Para ícones consistentes.
- **Google Fonts (Outfit)**: Tipografia moderna.

## 🛠️ Instalação e Execução

### Pré-requisitos
- Node.js (v18 ou superior)
- npm ou yarn

### Passo a Passo

1. Clone o repositório:
   ```bash
   git clone https://github.com/ygorrpinheiro98/luminaria_pc.git
   ```

2. Entre na pasta do projeto:
   ```bash
   cd luminaria_pc
   ```

3. Instale as dependências:
   ```bash
   npm install
   ```

4. Inicie o aplicativo em modo de desenvolvimento:
   ```bash
   npm run electron:dev
   ```

## 📦 Build para Produção

Para gerar o executável (.exe para Windows ou .deb/.rpm para Linux):
```bash
npm run build
# O Electron-builder será configurado futuramente para empacotamento completo
```

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

---
Feito com ❤️ por [Ygor Pinheiro](https://github.com/ygorrpinheiro98)
