# Meu Closet 3D

Provador 3D com personal stylist. Esta é a versão para publicar: não contém as imagens das tatuagens nem chaves.

## Publicar pelo site do GitHub (sem instalar nada)

1. Extraia o .zip no computador.
2. No GitHub, crie um repositório vazio, por exemplo `meu-closet`. No plano gratuito, ele precisa ser **público** para usar o Pages.
3. Em **Add file → Upload files**, envie em duas vezes (o GitHub aceita até 100 arquivos por envio):
   - arraste a pasta `assets` e clique em **Commit changes**;
   - volte e arraste **todo o resto**, e clique em **Commit changes**.
4. Em **Settings → Pages**, em **Branch**, escolha `main` e `/ (root)` e clique em **Save**.
5. Espere alguns minutos. O endereço será `https://SEU-USUARIO.github.io/meu-closet/`.

O `index.html` precisa ficar na raiz do repositório, não dentro de outra pasta.

## Senha, nuvem e IA

Siga [docs/SENHA-E-IA.md](docs/SENHA-E-IA.md). Sem esse passo, o app funciona sem senha e sem IA, e as roupas ficam salvas só no navegador de cada aparelho.

**Nunca coloque a chave da IA, nem a chave `secret` ou `service_role` do Supabase, em nenhum arquivo deste repositório.**

## Licenças

Corpo, roupas-base e texturas: MakeHuman (CC0). three.js: MIT, em `vendor/three/build/LICENSE`.