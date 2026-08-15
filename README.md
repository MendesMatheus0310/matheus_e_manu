# Nossa História+

Aplicação web romântica em formato de plataforma de streaming, com catálogo de memórias, mapa interativo, modal cinematográfico, favoritos salvos no navegador, busca e timeline.

## Como executar

```bash
npm install
npm run dev
```

Depois abra o endereço mostrado no terminal.

## Onde personalizar

As memórias ficam em `src/data/memories.js`.

Para trocar pelos seus conteúdos, edite campos como:

- `title`: título da memória
- `description`: texto da lembrança
- `date`: data no formato `AAAA-MM-DD`
- `place`: nome do local
- `latitude` e `longitude`: coordenadas do mapa
- `category`: categoria do catálogo
- `cover`: imagem principal
- `stills`: galeria de fotos
- `video`: caminho do vídeo, caso exista
- `favorite`: favorito inicial

Você pode usar arquivos locais colocando fotos e vídeos dentro de `public/memorias/...` e referenciando assim:

```javascript
cover: "/memorias/primeiro-encontro/capa.jpg",
video: "/memorias/primeiro-encontro/video.mp4"
```

A data inicial do relacionamento fica em `relationshipStartDate`, no mesmo arquivo.
