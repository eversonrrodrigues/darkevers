RUMO A TITÃ — PACOTE PARA O SITE DARKEVERS (GITHUB PAGES)
==========================================================

CONTEÚDO DESTE ZIP
  rumo-a-titan/index.html   o jogo completo (arquivo único, sem
                            dependências externas)
  rumo-a-titan/sw.js        service worker no padrão dos outros
                            jogos: offline + aviso "Nova versão
                            disponível, toque para atualizar"
  README.txt                este arquivo (NÃO precisa subir)

COMO SUBIR (junto dos outros jogos, sem apagar nada)
1. Extraia o zip numa pasta do PC/celular.
2. Repositório darkevers > aba Code > Add file > Upload files.
3. Arraste a pasta rumo-a-titan INTEIRA (com index.html e sw.js
   dentro) e clique em "Commit changes".
   - NÃO arraste o index.html solto para a raiz: sobrescreveria a
     página inicial do site.
   - Não apague nem substitua nenhuma pasta dos outros jogos:
     este pacote só ADICIONA a pasta nova rumo-a-titan/.
4. Espere 1-2 minutos e abra com internet:
   https://eversonrrodrigues.github.io/darkevers/rumo-a-titan/

OBSERVAÇÕES
- Este pacote NÃO mexe na página inicial (index.html da raiz):
  o card/link do Rumo a Titã na home é um passo separado, quando
  você quiser anunciar o jogo na página principal.
- Save: as chaves são as mesmas do arquivo de teste
  (tour_prova_v1 e companheiras). Mas save de navegador é por
  endereço: quem jogou o arquivo solto (download/WhatsApp) começa
  do zero neste endereço novo, e o progresso feito aqui fica
  guardado neste endereço. Atualizações futuras neste mesmo
  endereço NÃO apagam o save de ninguém.
- Créditos Darkevers já estão dentro do jogo (Configurações e
  tela final): "Um jogo de Darkevers", concepção/direção/design,
  gratuito sem propagandas, © 2026 Darkevers.
- Offline: depois da primeira abertura com internet, o jogo abre
  sem internet pela cópia guardada pelo sw.js.

PRÓXIMAS ATUALIZAÇÕES DESTE JOGO
Suba index.html + sw.js da pasta rumo-a-titan/, trocando o número
da versão no sw.js (darkevers-rumo-a-titan-v2, v3...). É a troca do
sw.js que dispara o aviso "Nova versão disponível" para o jogador.
