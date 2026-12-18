# ARA 1485 · Atlas de Locais de Lançamento

[English](README.md) · **Português** · [Español](README.es.md)

![ARA 1485 demo](assets/demo.gif)

<img src="assets/logo.svg" alt="ARA 1485 logo" width="96" align="left">

**Cada costa que lança foguetes ao céu — e quanta velocidade gratuita a Terra dá a cada uma.**

Locais de lançamento do mundo com vantagens de latitude: bônus de rotação, inclinação mínima e nota equatorial. Tudo roda na sua máquina: sem conta, sem telemetria, sem rede externa, sem CDN. Seu JSON nunca sai do computador.

<br clear="left">

![Mapa costeiro de lançamentos — o ponto é longitude × latitude](assets/print.png)

## O que faz

- Bônus de rotação por local (m/s) a partir da latitude: 465·cos(latitude), a velocidade gratuita para leste que o planeta entrega a cada foguete.
- A inclinação direta mínima é |latitude| — por isso locais equatoriais alcançam a órbita geoestacionária mais barato.
- Nota equatorial (0–100), ranking e contagem de locais quase equatoriais (|lat| < 10°).
- **Mapa costeiro de lançamentos — o ponto é longitude × latitude** — dark premium dashboard, complete interface in English (default), Portuguese and Spanish with a visible EN/PT/ES selector and the preference saved in `localStorage`.

![Gráfico gerado pelo próprio agente](assets/grafico.svg)

## Exemplo real (demonstração determinística)

```console
$ ./bin/ara1485 demo
ARA 1485 Launch Sites Atlas — demo (fixed illustrative set, 2026)
8 sites · best rotational bonus: Alcântara (464.6 m/s) · near-equatorial: 2
  Alcântara                          lat   -2.37  bonus 464.6 m/s  min-incl 2.37°  score 99.91
  Kourou (Guiana Space Centre)       lat    5.16  bonus 463.12 m/s  min-incl 5.16°  score 99.59
  Sriharikota (Satish Dhawan)        lat   13.72  bonus 451.73 m/s  min-incl 13.72°  score 97.15
  Wenchang                           lat   19.61  bonus 438.03 m/s  min-incl 19.61°  score 94.2
  Cape Canaveral                     lat   28.49  bonus 408.69 m/s  min-incl 28.49°  score 87.89
  Tanegashima                        lat    30.4  bonus 401.07 m/s  min-incl 30.4°  score 86.25
  Mahia Peninsula                    lat  -39.26  bonus 360.04 m/s  min-incl 39.26°  score 77.43
  Baikonur                           lat   45.92  bonus 323.48 m/s  min-incl 45.92°  score 69.57
```

Um array de locais ou `{"sites":[...]}`; cada um precisa de `name`, `country`, `lat` (-90..90), `lon` (-180..180); `operator` opcional.

```console
$ ./bin/ara1485 analyze exemplo/sites.json
$ ./bin/ara1485 analyze exemplo/sites.json --json
```

## Como rodar

```console
$ make check
$ ./bin/ara1485 serve   # http://127.0.0.1:14850
```

Zero dependências (só biblioteca padrão de TypeScript). O servidor escuta apenas em `127.0.0.1:14850`.

## API (só local)

`GET /api/health` → `{"ok":true,"agente":"ara1485","porta":14850}` · `GET /api/demo` → JSON da análise de demonstração · `POST /api/analyze` com seu JSON → JSON da análise · `GET /` → página trilíngue (inglês padrão, seletor EN/PT/ES, preferência salva).

## Testes

`make check` roda a suíte completa (núcleo, servidor e checagens trilíngues: dicionários EN/PT/ES com chaves idênticas, seletor de idioma com preferência salva e os três READMEs linkados), regenera `assets/grafico.svg` e compara byte a byte, e roda a demonstração e o arquivo de exemplo.

## Privacidade

Tudo roda na sua máquina: sem conta, sem telemetria, sem rede externa, sem CDN. Seu JSON nunca sai do computador.

## Limites honestos

A demonstração incluída é um conjunto pequeno, fixo e ilustrativo (ano de referência 2026), não um registro completo ou oficial; datas e bandeiras são simplificadas para aprendizado e comparação. Confira detalhes operacionais ou históricos com as agências e fontes primárias.

## Licença

MIT © 2026 allyxzs. Veja [LICENSE](LICENSE).
