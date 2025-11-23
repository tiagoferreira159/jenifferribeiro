# 📸 Guia de Configuração - Carrossel de Imagens

## ✅ **Correções Implementadas**

### **Problema Anterior:**
- ❌ Imagens cortadas com `object-fit: cover`
- ❌ Perda de detalhes importantes das fotos
- ❌ Experiência visual prejudicada

### **Solução Implementada:**
- ✅ **`object-fit: contain`** - Mostra a imagem completa
- ✅ **Fundo neutro** (#f8f9fa) para espaços vazios
- ✅ **Centralização perfeita** com flexbox
- ✅ **Overlay suave** para melhor legibilidade

## 🎨 **Configurações Atuais**

### **Desktop (70vh)**
```css
.carousel-item {
  height: 70vh;
  object-fit: contain; /* Imagem completa */
  background: #f8f9fa; /* Fundo neutro */
}
```

### **Mobile (50vh)**
```css
.carousel-item {
  height: 50vh;
  object-fit: contain; /* Imagem completa */
}
```

## 🔧 **Opções de Personalização**

### **1. Se quiser UMA imagem específica com corte:**
Adicione a classe `full-cover` ao carousel-item:
```html
<div class="carousel-item full-cover">
  <img src="sua-imagem.jpg" alt="Descrição">
</div>
```

### **2. Alterar altura do carrossel:**
```css
/* Desktop */
.carousel-item { height: 80vh; } /* Mais alto */
.carousel-item { height: 60vh; } /* Mais baixo */

/* Mobile */
@media (max-width: 768px) {
  .carousel-item { height: 40vh; } /* Mais baixo */
}
```

### **3. Remover fundo neutro (se preferir transparente):**
```css
.carousel-item { background: transparent; }
```

### **4. Ajustar intensidade do overlay:**
```css
.carousel-overlay {
  background: linear-gradient(45deg, rgba(0,0,0,0.1), rgba(0,0,0,0.05)); /* Mais claro */
  background: linear-gradient(45deg, rgba(0,0,0,0.4), rgba(0,0,0,0.2)); /* Mais escuro */
}
```

## 📱 **Recomendações de Imagem**

### **Formato Ideal:**
- **Largura**: 1920px
- **Altura**: 1080px (16:9)
- **Formato**: JPG ou PNG
- **Qualidade**: 85-90%

### **Tipos que funcionam melhor:**
- ✅ **Fotos horizontais** (paisagem)
- ✅ **Imagens com foco central**
- ✅ **Fotos do consultório completo**
- ✅ **Imagens com boa iluminação**

### **Evitar:**
- ❌ Imagens muito verticais (portrait)
- ❌ Texto pequeno importante nas bordas
- ❌ Imagens com foco nas extremidades

## 🎯 **Resultado Final**

### **Desktop:**
```
┌─────────────────────────────────────┐
│                                     │
│    [  IMAGEM COMPLETA VISÍVEL  ]    │
│                                     │
└─────────────────────────────────────┘
```

### **Mobile:**
```
┌─────────────────┐
│                 │
│ [ IMG COMPLETA] │
│                 │
└─────────────────┘
```

## 🚀 **Como Testar**

1. **Abra o site** no navegador
2. **Verifique** se as 3 imagens aparecem completas
3. **Teste no mobile** (F12 > Mode Responsivo)
4. **Observe** se não há cortes importantes

## 🛠️ **Solução de Problemas**

### **Se a imagem ficar muito pequena:**
```css
.carousel-item img { 
  min-height: 60vh; 
  object-fit: cover; /* Apenas para essa imagem */
}
```

### **Se sobrar muito espaço vazio:**
```css
.carousel-item { 
  height: 60vh; /* Reduzir altura */
}
```

### **Para forçar uma imagem específica preencher tudo:**
```html
<div class="carousel-item" style="background: url('sua-imagem.jpg') center/cover no-repeat;">
  <div class="carousel-overlay"></div>
  <!-- Remove a tag <img> desta imagem específica -->
</div>
```

---

## 📞 **Suporte Rápido**

**Configuração atual:** ✅ Imagens completas, sem cortes, centralizadas
**Mobile friendly:** ✅ Responsivo e otimizado
**Performance:** ✅ Carregamento rápido

**🎉 Pronto para uso!**