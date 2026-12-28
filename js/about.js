<!-- Cloudflare KV: Global visitor tracking (Read only script: GET) -->
  <script>
  document.addEventListener("DOMContentLoaded", () => {
    const sitios = [
      { 
        nombre: "vhtforge", 
        url: "https://visitas.vhtforge.workers.dev/?site=vhtforge",
        idElemento: "contador-vhtforge"
      },
      { 
        nombre: "vhtforge-fotolog", 
        url: "https://visitas.vhtforge.workers.dev/?site=vhtforge-fotolog",
        idElemento: "contador-vhtforge-fotolog"
      }
    ];
    sitios.forEach(sitio => {
      fetch(sitio.url)
        .then(res => {
          if (!res.ok) throw new Error(`Código ${res.status}`);
          return res.json();
        })
        .then(datos => {
          const elemento = document.getElementById(sitio.idElemento);
          if (elemento) {
            elemento.textContent = datos.views;
          }
        })
        .catch(err => {
          console.error(`Error al leer visitas de ${sitio.nombre}:`, err);
          const elemento = document.getElementById(sitio.idElemento);
          if (elemento) elemento.textContent = "--";
        });
    });
  });
</script>
