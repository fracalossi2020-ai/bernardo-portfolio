# Portfólio · Bernardo Fracalossi

Site estático (HTML, CSS e JavaScript puro), identidade verde-escuro e verde-limão. Não precisa instalar nada nem fazer build, e roda direto no GitHub Pages.

## Estrutura

```
index.html        Estrutura das seções (hero, projetos, simulador, sobre, contato)
css/style.css     Visual completo, cores nas variáveis do topo (:root)
js/data.js        CONTEÚDO: contatos, mensagens do WhatsApp, projetos, tecnologias e simulador
js/main.js        Interações: carrossel, detalhes, simulador, formulário
assets/           Fotos e capturas dos projetos
```

## Como editar

- **Adicionar ou mudar um projeto:** edite `PROJECTS` em `js/data.js`. O carrossel e o modal de detalhes se montam sozinhos.
- **Tecnologias:** edite `SKILLS` em `js/data.js`.
- **WhatsApp:** número e mensagem padrão ficam em `CONTACT` e `DEFAULT_MSG` (`js/data.js`). Qualquer link com `data-wa="mensagem"` no HTML abre o WhatsApp com aquela mensagem pronta.
- **Cores:** altere as variáveis `--graphite`, `--forest`, `--sage`, `--lime` e `--ivory` no topo de `css/style.css`.

## Rodar localmente

Os scripts usam módulos JavaScript, por isso o site precisa de um servidor (abrir o arquivo direto não funciona):

```bash
python -m http.server 5500
```

Depois, abra http://localhost:5500.

## Logo e imagens

- `assets/logo.svg` é o logo em vetor (usado no menu, rodapé, detalhes dos projetos e ícone da aba).
- `assets/logo-32.png`, `logo-app-180.png` e `logo-app-512.png` são os ícones da aba e do atalho no celular.
- As fotos e o logo originais, em tamanho cheio, ficam fora do site, na pasta `../imagens-originais`.
