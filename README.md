# Restaurante "Parrilla del Mundo" – Carta Ejemplo

Este repositorio contiene un ejemplo de cómo podría estructurarse la carta digital de tu restaurante, con los siguientes requisitos:

- **Multilingüe**: Español, Inglés y Francés.
- **Imágenes 3D** (placeholder). 
- **Hospedado en la nube** (Google Cloud Storage estático o GitHub Pages).
- **Código QR** que dirige al menú.

## Estructura del proyecto

```
restaurant_menu_example/
├─ index.html          # Página principal del menú
├─ style.css           # Estilos visuales
├─ menu.json           # Datos del menú con traducciones
├─ generate_qr.py      # Script rápido para crear el QR (usa la API pública)
└─ assets/
   └─ placeholder-3d.jpg  # Imagen de ejemplo (reemplazar por renders 3D)
```

## Uso rápido

1. **Abrir** `index.html` en un navegador para ver la carta.
2. **Cambiar** los platos, precios y colores editando `menu.json`.
3. **Generar** el QR ejecutando:
   ```bash
   python generate_qr.py "https://<your‑hosted‑url>/index.html"
   ```
   El QR se guardará como `menu_qr.png`.
4. **Desplegar** en la nube:
   - **Google Cloud Storage**: sigue la guía de [hosting estático] (https://cloud.google.com/storage/docs/hosting-static-website).
   - **GitHub Pages**: sube este directorio a un repositorio y habilita Pages.

---

### Próximos pasos
- Sustituir `assets/placeholder-3d.jpg` por renderizados 3D de tus platos.
- Añadir más estilos o interactividad (p. ej., filtros por categoría).
- Personalizar colores y tipografía modificando `style.css`.

---

**¡Listo!** Usa este ejemplo como base y ve ajustando los detalles (nombres, precios, colores) según necesites.
