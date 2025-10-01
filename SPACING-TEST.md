# TEST DES ESPACEMENTS

Ouvre la console développeur (F12) et colle ce code pour vérifier les espacements :

```javascript
// Vérifier les paddings du Hero
const hero = document.querySelector('section');
console.log('Hero padding:', window.getComputedStyle(hero).paddingLeft);

// Vérifier tous les containers
document.querySelectorAll('section > div').forEach((div, i) => {
  console.log(`Section ${i} padding:`, window.getComputedStyle(div).paddingLeft);
});

// Vérifier les buttons
document.querySelectorAll('a[class*="px-"]').forEach((btn, i) => {
  const styles = window.getComputedStyle(btn);
  console.log(`Button ${i}:`, {
    paddingLeft: styles.paddingLeft,
    paddingTop: styles.paddingTop,
  });
});
```

## Classes attendues :

### Hero Section
- `px-6` (24px mobile)
- `sm:px-12` (48px tablet)
- `lg:px-16` (64px desktop)
- `xl:px-24` (96px XL)

### Sections content
- `px-6 sm:px-12 lg:px-16 xl:px-24`

### Buttons (large)
- `px-9 py-4` (36px horizontal, 16px vertical)

## Si tu ne vois AUCUN changement :

1. **Vide le cache** : CTRL + SHIFT + R (Windows) ou CMD + SHIFT + R (Mac)
2. **Ouvre en navigation privée** pour tester
3. **Vérifie dans l'inspecteur** si les classes sont présentes dans le HTML

## Vérification rapide :

Sur la page d'accueil, clique droit sur le Hero → "Inspecter"

Tu devrais voir dans le HTML :
```html
<section class="relative min-h-screen flex items-center justify-center overflow-hidden px-6 sm:px-12 lg:px-16 xl:px-24">
```

Si tu vois toujours `px-4 sm:px-6 lg:px-8`, c'est que le navigateur utilise l'ancienne version en cache.
