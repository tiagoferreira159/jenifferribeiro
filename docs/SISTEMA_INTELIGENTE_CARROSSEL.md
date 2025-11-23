### 🎯 SISTEMA INTELIGENTE DE CARROSSEL
**Detecção Automática: Portrait vs Landscape**

---

## 📋 FUNCIONALIDADE IMPLEMENTADA

### 🔍 **Detecção Automática**
- **JavaScript** calcula aspect ratio de cada imagem
- **Critério**: `aspectRatio > 1.2` = Paisagem | `≤ 1.2` = Retrato
- **Classes CSS** aplicadas automaticamente: `.landscape` ou `.portrait`

---

## 🎨 COMPORTAMENTOS

### 🖼️ **IMAGENS PAISAGEM** (Horizontal)
```css
.carousel-item.landscape
```
**Características:**
- ❌ **SEM fundo blur** (`:before` desabilitado)
- ✅ **object-fit: cover** - Preenche 100% sem espaços
- ✅ **width: 100%** - Largura total
- ✅ **height: 100vh** - Altura total no desktop
- ✅ **height: 60vh** - Altura otimizada no mobile

### 🖼️ **IMAGENS RETRATO** (Vertical)
```css
.carousel-item:not(.landscape)
```
**Características:**
- ✅ **COM fundo blur** da mesma imagem
- ✅ **object-fit: contain** - Imagem completa sem corte
- ✅ **max-height: 85vh** - Altura limitada no desktop
- ✅ **max-height: 60vh** - Altura limitada no mobile

---

## 🖥️ RESPONSIVIDADE

### **Desktop** (> 768px)
- **Paisagem**: 100vh altura, cover preenchimento
- **Retrato**: 85vh altura, contain centralizado + blur

### **Mobile** (≤ 768px)
- **Paisagem**: 60vh altura, cover preenchimento  
- **Retrato**: 60vh altura, contain centralizado + blur

---

## 🔄 PROCESSAMENTO AUTOMÁTICO

1. **Carregamento**: JavaScript aguarda `img.onload`
2. **Medição**: `naturalWidth` vs `naturalHeight`
3. **Classificação**: Calcula aspect ratio
4. **Aplicação**: Adiciona classe CSS correspondente
5. **Visual**: CSS aplica comportamento automaticamente

---

## 📊 LOGS DO CONSOLE

```javascript
"Slide 1: PAISAGEM (1920x1080) - Ratio: 1.78"
"Slide 2: RETRATO (720x1280) - Ratio: 0.56"
```

---

## ✅ RESULTADOS ESPERADOS

### **ANTES** ❌
- Imagens paisagem com laterais escuras
- Fundo blur desnecessário para horizontais
- Inconsistência visual

### **DEPOIS** ✅  
- **Paisagem**: Preenchimento total sem espaços
- **Retrato**: Blur background + imagem completa
- **Automático**: Zero configuração manual
- **Responsivo**: Mobile e desktop otimizados

---

## 🎯 COMPATIBILIDADE

- ✅ **Desktop**: Chrome, Firefox, Safari, Edge
- ✅ **Mobile**: iOS Safari, Chrome Mobile
- ✅ **Responsive**: Bootstrap 5 breakpoints
- ✅ **Performance**: Detecção otimizada uma única vez