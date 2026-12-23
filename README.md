# Addio a Clint Eastwood, scegli il tuo film del cuore

Sondaggio interattivo Radar – QN: un voto per l'attore e uno per il regista

- Pagina: https://antoniodelprete10-cloud.github.io/eastwood/sondaggio/
- Dati delle schede: `data/film.csv` (separatore `;`)
- Foto: `sondaggio/foto/`, icone dei premi: `sondaggio/icone/`
- Servizio per contare i voti: `conteggio/` (Cloudflare Worker `eastwood-voti` + database D1 `eastwood`), indirizzo in `ENDPOINT` dentro `sondaggio/index.html`

Se `ENDPOINT` è vuoto i voti non vengono raccolti e non compare alcun risultato

## Snippet per il CMS

```html
<iframe src="https://antoniodelprete10-cloud.github.io/eastwood/sondaggio/" width="100%" height="1180" frameborder="0" scrolling="no" title="Addio a Clint Eastwood: scegli il tuo film del cuore"></iframe>
<script>
(function(){if(window.__radarQNv2)return;window.__radarQNv2=1;var O="https://antoniodelprete10-cloud.github.io";var MQ=window.matchMedia("(prefers-color-scheme:dark)");function frames(){return Array.prototype.filter.call(document.getElementsByTagName("iframe"),function(f){return(f.getAttribute("src")||"").indexOf(O+"/")===0;});}function theme(){var t=document.documentElement.getAttribute("data-theme");return t==="dark"||t==="light"?t:(MQ.matches?"dark":"light");}function bgOf(el){for(;el&&el.nodeType===1;el=el.parentElement){var c=getComputedStyle(el).backgroundColor;if(c&&c !=="transparent"&&!/rgba\([^)]*,\s*0\)$/.test(c))return c;}return null;}function send(f){try{f.contentWindow.postMessage({sentinel:"radar-qn",type:"theme",theme:theme(),bg:bgOf(f.parentElement)},O);}catch(e){}}function sendAll(){frames().forEach(send);}window.addEventListener("message",function(e){if(e.origin !==O)return;var d=e.data;if(!d||d.sentinel !=="radar-qn"||d.type !=="height")return;frames().forEach(function(f){if(f.contentWindow !==e.source)return;var h=Math.ceil(+d.height);if(h > 0&&20000 > h)f.style.height=h+"px";send(f);});});new MutationObserver(function(){sendAll();setTimeout(sendAll,400);}).observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]});if(MQ.addEventListener)MQ.addEventListener("change",sendAll);})();
</script>
```
