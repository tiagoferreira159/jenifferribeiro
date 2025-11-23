# 📋 Site da Dra. Jeniffer Ribeiro - Documentação do Projeto

## 📁 Estrutura do Projeto

```
site_dra_jenniffer_ok/
│
├── 📄 index.html                    # Página principal do site
│
├── 📁 assets/                       # Recursos estáticos
│   ├── 📁 css/                      # Folhas de estilo
│   │   └── 📄 style.css            # CSS principal do site
│   │
│   ├── 📁 js/                       # Scripts JavaScript
│   │   └── 📄 main.js              # JavaScript principal
│   │
│   ├── 📁 images/                   # Imagens do site
│   │   ├── 📁 carousel/            # Imagens do carrossel
│   │   │   ├── 🖼️ carousel1.jpg    # Slide 1
│   │   │   ├── 🖼️ carousel2.jpg    # Slide 2
│   │   │   └── 🖼️ carousel3.jpg    # Slide 3
│   │   │
│   │   ├── 📁 team/                # Fotos da equipe
│   │   │   └── (adicionar fotos aqui)
│   │   │
│   │   └── 📁 icons/               # Ícones e logos
│   │       └── 🖼️ logo.png         # Logo da clínica
│   │
│   └── 📁 videos/                   # Arquivos de vídeo (se houver)
│       └── (adicionar vídeos aqui)
│
└── 📁 docs/                         # Documentação
    └── 📄 README.md                # Este arquivo
```

## 🚀 Tecnologias Utilizadas

### Frontend
- **HTML5**: Estrutura semântica moderna
- **CSS3**: Estilos avançados com variáveis CSS, gradientes e animações
- **JavaScript ES6+**: Interatividade e animações dinâmicas
- **Bootstrap 5.3**: Framework CSS responsivo
- **Font Awesome 6.0**: Ícones vetoriais
- **Google Fonts**: Tipografia Poppins

### Funcionalidades
- ✅ Design responsivo (Mobile First)
- ✅ Carrossel de imagens automático
- ✅ Animações de scroll reveal
- ✅ Contadores animados
- ✅ Loading screen
- ✅ Smooth scrolling
- ✅ Integração WhatsApp
- ✅ SEO otimizado

## 🎨 Paleta de Cores

```css
:root {
  --primary-color: #667eea;          /* Azul principal */
  --primary-light: #764ba2;          /* Roxo complementar */
  --success-color: #25D366;          /* Verde WhatsApp */
  --text-dark: #2c3e50;             /* Texto escuro */
  --text-muted: #5a6c7d;            /* Texto secundário */
}
```

## 📱 Breakpoints Responsivos

- **Mobile**: até 768px
- **Tablet**: 768px - 992px
- **Desktop**: 992px+

## 🔧 Como Usar

### 1. Desenvolvimento Local
```bash
# Apenas abra o index.html em qualquer navegador moderno
# Ou use um servidor local como Live Server do VS Code
```

### 2. Adicionando Conteúdo

#### Imagens do Carrossel
- Substitua os arquivos em `assets/images/carousel/`
- Mantenha proporção 16:9 para melhor resultado
- Resolução recomendada: 1920x1080px

#### Foto da Doutora
- Adicione em `assets/images/team/`
- Atualize o src no HTML: `assets/images/team/dra-jeniffer.jpg`

#### Vídeos
- Adicione arquivos em `assets/videos/` ou use embeds do YouTube
- Para YouTube, substitua os placeholders na seção de vídeos

### 3. Customização

#### Cores
Edite as variáveis CSS em `assets/css/style.css`:
```css
:root {
  --primary-color: #SuaCor;
  /* ... outras variáveis */
}
```

#### Textos
Edite diretamente no `index.html` ou crie um sistema de gerenciamento de conteúdo.

#### Animações
Configure em `assets/js/main.js`:
```javascript
const CONFIG = {
  LOADING_DELAY: 1000,
  ANIMATION_DURATION: 800,
  COUNTER_DURATION: 2000,
  CAROUSEL_INTERVAL: 4000
};
```

## 📞 Integração WhatsApp

O botão WhatsApp está configurado para o número: **+55 85 99695-7251**

Para alterar:
1. Edite a função `openScheduleModal()` em `main.js`
2. Atualize todos os links `href="https://wa.me/5585996957251"`

## 🔍 SEO e Performance

### Otimizações Implementadas
- ✅ Meta tags otimizadas
- ✅ Estrutura semântica HTML5
- ✅ Lazy loading de imagens (preparado)
- ✅ Compressão de CSS
- ✅ Loading assíncrono de recursos

### Recomendações Futuras
- [ ] Implementar cache de recursos
- [ ] Otimizar imagens (WebP)
- [ ] Adicionar service worker
- [ ] Configurar CDN

## 🚀 Deploy

### Opções de Hospedagem
1. **GitHub Pages** (gratuito)
2. **Netlify** (gratuito)
3. **Vercel** (gratuito)
4. **Firebase Hosting** (gratuito)

### Passos para Deploy
1. Faça upload de todos os arquivos
2. Configure domínio customizado (se necessário)
3. Ative HTTPS
4. Configure redirects se necessário

## 📊 Monitoramento

### Métricas Importantes
- Tempo de carregamento
- Taxa de conversão (cliques no WhatsApp)
- Navegação por seção
- Taxa de rejeição

### Ferramentas Recomendadas
- Google Analytics 4
- Google Search Console
- PageSpeed Insights
- GTmetrix

## 🔄 Atualizações Futuras

### Próximas Implementações
- [ ] Sistema de agendamento integrado
- [ ] Blog/artigos sobre odontologia
- [ ] Galeria de antes/depois
- [ ] Sistema de depoimentos
- [ ] Chat online
- [ ] Formulário de contato completo

### Melhorias Técnicas
- [ ] Progressive Web App (PWA)
- [ ] Modo escuro
- [ ] Múltiplos idiomas
- [ ] Integração com Google Maps
- [ ] Schema markup

## 📝 Manutenção

### Checklist Mensal
- [ ] Verificar links quebrados
- [ ] Atualizar conteúdo se necessário
- [ ] Backup dos arquivos
- [ ] Teste em diferentes dispositivos
- [ ] Verificar velocidade do site

### Checklist Anual
- [ ] Atualizar dependências (Bootstrap, Font Awesome)
- [ ] Renovar certificado SSL
- [ ] Revisar design e UX
- [ ] Análise de competidores
- [ ] Atualização de conteúdo estratégico

---

## 📞 Suporte

Para dúvidas sobre implementação ou customização, consulte:
- Documentação do Bootstrap: https://getbootstrap.com/docs/5.3/
- MDN Web Docs: https://developer.mozilla.org/
- Font Awesome: https://fontawesome.com/

**Desenvolvido com ❤️ para a Dra. Jeniffer Ribeiro**