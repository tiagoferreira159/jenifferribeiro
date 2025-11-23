# 🎯 GUIA RÁPIDO - ALTERAR NÚMEROS DO CONTADOR

## 📊 COMO ALTERAR "MAIS DE X MIL"

### 🔧 **Arquivo**: `index.html` (linha ~254)

```html
<div class="achievement-number-text">
  <span class="achievement-prefix">MAIS DE</span>
  <span class="achievement-main-number" data-target="10">0</span>
  <span class="achievement-suffix">MIL</span>
</div>
```

---

## ⚡ ALTERAÇÕES RÁPIDAS

### **Para alterar o número:**
**Mudar apenas**: `data-target="10"`

| Valor Desejado | Código |
|----------------|--------|
| **MAIS DE 5 MIL** | `data-target="5"` |
| **MAIS DE 15 MIL** | `data-target="15"` |
| **MAIS DE 20 MIL** | `data-target="20"` |
| **MAIS DE 50 MIL** | `data-target="50"` |

---

## 🎨 PERSONALIZAR FORMATO

### **Mudar texto:**
```html
<!-- Formato atual -->
<span class="achievement-prefix">MAIS DE</span>
<span class="achievement-main-number" data-target="10">0</span>
<span class="achievement-suffix">MIL</span>

<!-- Exemplos personalizados -->
<span class="achievement-prefix">MAIS DE</span>
<span class="achievement-main-number" data-target="2">0</span>
<span class="achievement-suffix">MIL</span>

<span class="achievement-prefix">ACIMA DE</span>
<span class="achievement-main-number" data-target="25">0</span>
<span class="achievement-suffix">MIL</span>

<span class="achievement-prefix">+</span>
<span class="achievement-main-number" data-target="100">0</span>
<span class="achievement-suffix">K</span>
```

---

## 📱 RESULTADO VISUAL

```
    MAIS DE
      15          ← Número animado
     MIL
Pacientes Atendidos
```

---

## 🚀 BENEFÍCIOS

✅ **Impactante**: Visual em 3 linhas com destaque  
✅ **Simples**: Alterar apenas 1 número  
✅ **Flexível**: Qualquer valor (5, 10, 15, 25, 50...)  
✅ **Animado**: Contador sobe de 0 até o valor final  
✅ **Responsivo**: Funciona em mobile e desktop

---

## ⚠️ IMPORTANTE

- **Sempre usar números inteiros**: `data-target="15"` ✅
- **Não usar pontos ou vírgulas**: `data-target="15.000"` ❌  
- **Não usar sinais**: `data-target="+15"` ❌

**Apenas altere o número e pronto!** 🎯