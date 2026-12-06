// Aplicativos populares, curados a partir das perguntas frequentes da
// categoria "Softwares populares" (lyraos-desktop, Discussions #273–#283,
// #355, #391, #442–#480). Só entram apps instaláveis com um clique: pacote
// oficial (`origin: "official"`, nome do RPM) ou Flathub (`origin: "flathub"`,
// id do app). Pacote que só existe no repositório do fabricante leva `repo`
// (o Edge): o cartão adiciona o repositório, com a chave aprovada pelo
// usuário, antes de instalar.
//
// `logo` é o id do app no Flathub; o arquivo fica em ui/img/popular/<logo>.png
// (baixado por scripts/update-popular-logos.py). Só levam logo os projetos
// comunitários com ícone em licença livre. Marcas de empresas ou com política
// de marca restritiva (Spotify, Discord, Steam, Mozilla, Google etc.) ficam
// sem `logo` e mostram o ícone genérico com a inicial do nome: decisão do
// mantenedor em 31/10/2026, para evitar problema de marca registrada.

import { N_ } from "../../i18n.js";

export const POPULAR = [
  {
    // Lyra Driver (lyra-os-linux/lyra-driver): app próprio que detecta a
    // placa e instala, testa e mantém o driver NVIDIA pelo guia do fórum,
    // com polkit e snapshot. O Vega só instala o pacote e abre o app
    // (decisão do mantenedor em 16/11/2026, no lugar do cartão NVIDIA).
    id: "drivers",
    title: N_("Drivers"),
    apps: [
      { name: "Lyra Driver", origin: "official", id: "lyra-driver", logo: "org.lyraos.LyraDriver", command: "lyra-driver", launch: "org.lyraos.LyraDriver", tags: [N_("NVIDIA"), N_("GeForce"), N_("RTX"), N_("placa de vídeo"), N_("jogos")], text: N_("Detecta a placa de vídeo e instala, testa e mantém o driver oficial da NVIDIA, com ponto de restauração antes de cada mudança") },
    ],
  },
  {
    // Discussão #273. Chrome, Brave e Opera vêm do Flathub: os repositórios
    // deles não publicam a chave junto (repomd.xml.key), e o Vega só confia
    // em chave aprovada pelo usuário. O Edge publica, e segue o fluxo
    // "adicionar repositório + aprovar chave" do .NET.
    id: "browsers",
    title: N_("Navegadores"),
    apps: [
      { name: "Firefox", origin: "official", id: "MozillaFirefox", text: N_("Navegador da Mozilla; já vem no Lyra") },
      { name: "Google Chrome", origin: "flathub", id: "com.google.Chrome", text: N_("Navegador do Google") },
      { name: "Microsoft Edge", origin: "official", id: "microsoft-edge-stable", repo: { name: "microsoft-edge", url: "https://packages.microsoft.com/yumrepos/edge", fingerprint: "BC528686B50D79E339D3721CEB3E94ADBE1229CF" }, text: N_("Navegador da Microsoft, do repositório da Microsoft") },
      { name: "Brave", origin: "flathub", id: "com.brave.Browser", text: N_("Navegador com bloqueio de anúncios") },
      { name: "Opera", origin: "flathub", id: "com.opera.Opera", text: N_("Navegador com VPN e mensageiros na barra lateral") },
      { name: "Vivaldi", origin: "flathub", id: "com.vivaldi.Vivaldi", text: N_("Navegador personalizável") },
      { name: "Chromium", origin: "official", id: "chromium", text: N_("Navegador de código aberto") },
    ],
  },
  {
    id: "chat",
    title: N_("Conversa e e-mail"),
    apps: [
      { name: "Telegram", origin: "official", id: "telegram-desktop", text: N_("Mensagens rápidas, grupos e canais") },
      { name: "Discord", origin: "official", id: "discord", text: N_("Voz, vídeo e texto para comunidades") },
      { name: "Signal", origin: "flathub", id: "org.signal.Signal", text: N_("Mensagens com criptografia de ponta a ponta") },
      { name: "ZapZap", origin: "flathub", id: "com.rtosta.zapzap", tags: [N_("WhatsApp")], text: N_("WhatsApp Web num aplicativo (da comunidade)") },
      { name: "Zoom", origin: "flathub", id: "us.zoom.Zoom", tags: [N_("videoconferência"), N_("reunião online")], text: N_("Reuniões por vídeo") },
      { name: "Slack", origin: "flathub", id: "com.slack.Slack", text: N_("Conversa para equipes de trabalho") },
      { name: "Thunderbird", origin: "official", id: "MozillaThunderbird", tags: [N_("alternativa ao Outlook")], text: N_("E-mail, calendário e contatos") },
    ],
  },
  {
    id: "media",
    title: N_("Música e vídeo"),
    apps: [
      { name: "Spotify", origin: "flathub", id: "com.spotify.Client", text: N_("Streaming de música e podcasts") },
      { name: "Stremio", origin: "flathub", id: "com.stremio.Stremio", tags: [N_("filmes"), N_("séries")], text: N_("Central de filmes e séries") },
      { name: "Celluloid", origin: "official", id: "celluloid", logo: "io.github.celluloid_player.Celluloid", tags: [N_("mpv")], text: N_("Player de vídeo simples, baseado no mpv") },
      { name: "Rhythmbox", origin: "official", id: "rhythmbox", logo: "org.gnome.Rhythmbox3", text: N_("Biblioteca de músicas, rádios e podcasts") },
      { name: "Strawberry", origin: "official", id: "strawberry", logo: "org.strawberrymusicplayer.strawberry", text: N_("Player para coleções grandes de músicas") },
      { name: "Amberol", origin: "flathub", id: "io.bassi.Amberol", logo: "io.bassi.Amberol", text: N_("Toca uma pasta ou um álbum, sem biblioteca") },
      { name: "Easy Effects", origin: "flathub", id: "com.github.wwmm.easyeffects", logo: "com.github.wwmm.easyeffects", tasks: ["record"], text: N_("Equalizador e efeitos para o som e o microfone") },
    ],
  },
  {
    id: "creation",
    title: N_("Vídeo, áudio e gravação"),
    apps: [
      { name: "OBS Studio", origin: "flathub", id: "com.obsproject.Studio", logo: "com.obsproject.Studio", tasks: ["record"], tags: [N_("gravar a tela"), N_("transmissão ao vivo"), N_("live")], text: N_("Gravação de tela e transmissão ao vivo") },
      { name: "Kdenlive", origin: "official", id: "kdenlive", logo: "org.kde.kdenlive", tasks: ["edit"], tags: [N_("editor de vídeo")], text: N_("Edição de vídeo") },
      { name: "Shotcut", origin: "official", id: "shotcut", logo: "org.shotcut.Shotcut", tasks: ["edit"], tags: [N_("editor de vídeo")], text: N_("Edição de vídeo") },
      { name: "Audacity", origin: "official", id: "audacity", tasks: ["record", "edit"], tags: [N_("gravar áudio"), N_("podcast")], text: N_("Gravação e edição de áudio") },
      // FreeShow: só publica AppImage e RPM no GitHub, sem arquivo de
      // checksums; o Vega instala o AppImage 1.6.7, com SHA-256 fixado, na
      // conta do usuário (appimage_apps.rs).
      { name: "FreeShow", origin: "appimage", id: "freeshow", logo: "freeshow", tags: [N_("apresentações"), N_("projeção"), N_("igreja"), N_("letras de músicas")], text: N_("Apresentações e projeção para igrejas e eventos") },
      { name: "HandBrake", origin: "flathub", id: "fr.handbrake.ghb", logo: "fr.handbrake.ghb", tasks: ["edit"], tags: [N_("converter vídeo")], text: N_("Converte vídeos e reduz o tamanho") },
      { name: "SooperLooper", origin: "official", id: "sooperlooper", tasks: ["record"], tags: [N_("looper"), N_("loop ao vivo"), N_("JACK")], text: N_("Looper ao vivo: grava e sobrepõe camadas de áudio") },
    ],
  },
  {
    // vega#196: kit do OBS. Os plugins são extensões Flatpak do OBS
    // (com.obsproject.Studio.Plugin.*), instaladas pelo vegad com --runtime
    // (vegad#157). O DistroAV traz o runtime NDI, que é proprietário.
    id: "obs-kit",
    title: N_("Gravar e transmitir"),
    tasks: ["record"],
    // Mostra qual codificador por hardware o OBS pode usar (backend/encoders.rs).
    encoders: true,
    apps: [
      { name: "v4l2loopback", origin: "official", id: "v4l2loopback-autoload", tags: [N_("câmera virtual"), N_("Meet"), N_("Zoom")], text: N_("Câmera virtual do OBS para Meet, Zoom e Discord (módulo do kernel assinado pelo openSUSE)") },
      { name: "DroidCam", origin: "official", id: "droidcam", tags: [N_("celular como webcam")], text: N_("Usa o celular como câmera; instale o app DroidCam no celular") },
      { name: "DroidCam OBS", origin: "flathub", id: "com.obsproject.Studio.Plugin.DroidCam", tags: [N_("celular como webcam"), N_("plugin do OBS")], text: N_("Recebe a câmera do celular direto no OBS") },
      { name: "Background Removal", origin: "flathub", id: "com.obsproject.Studio.Plugin.BackgroundRemoval", tags: [N_("plugin do OBS"), N_("fundo virtual")], text: N_("Remove o fundo da câmera sem tela verde") },
      { name: "Aitum Multistream", origin: "flathub", id: "com.obsproject.Studio.Plugin.AitumMultistream", tags: [N_("plugin do OBS"), N_("multistream")], text: N_("Transmite em várias plataformas ao mesmo tempo") },
      { name: "Vertical Canvas", origin: "flathub", id: "com.obsproject.Studio.Plugin.VerticalCanvas", tags: [N_("plugin do OBS"), N_("Shorts"), N_("Reels"), N_("TikTok")], text: N_("Cena vertical para Shorts, Reels e TikTok") },
      { name: "Advanced Scene Switcher", origin: "flathub", id: "com.obsproject.Studio.Plugin.SceneSwitcher", tags: [N_("plugin do OBS")], text: N_("Troca de cena sozinho, por regras") },
      { name: "Source Record", origin: "flathub", id: "com.obsproject.Studio.Plugin.SourceRecord", tags: [N_("plugin do OBS")], text: N_("Grava a câmera e a tela em arquivos separados, para editar depois") },
      { name: "Move Transition", origin: "flathub", id: "com.obsproject.Studio.Plugin.MoveTransition", tags: [N_("plugin do OBS"), N_("transições")], text: N_("Transições que movem e animam as fontes") },
      { name: "Transition Table", origin: "flathub", id: "com.obsproject.Studio.Plugin.TransitionTable", tags: [N_("plugin do OBS"), N_("transições")], text: N_("Escolhe a transição para cada par de cenas") },
      { name: "Composite Blur", origin: "flathub", id: "com.obsproject.Studio.Plugin.CompositeBlur", tags: [N_("plugin do OBS"), N_("desfoque")], text: N_("Desfoque de fundo e de partes da cena") },
      { name: "Downstream Keyer", origin: "flathub", id: "com.obsproject.Studio.Plugin.DownstreamKeyer", tags: [N_("plugin do OBS"), N_("sobreposição")], text: N_("Logos e letreiros por cima de todas as cenas") },
      { name: "Input Overlay", origin: "flathub", id: "com.obsproject.Studio.Plugin.InputOverlay", tags: [N_("plugin do OBS"), N_("tutoriais")], text: N_("Mostra o teclado e o mouse na tela, para tutoriais") },
      { name: "Wayland Hotkeys", origin: "flathub", id: "com.obsproject.Studio.Plugin.WaylandHotkeys", tags: [N_("plugin do OBS"), N_("atalhos")], text: N_("Atalhos do OBS funcionando com a janela fora de foco") },
      { name: "OBS Vkcapture", origin: "flathub", id: "com.obsproject.Studio.Plugin.OBSVkCapture", tags: [N_("plugin do OBS"), N_("Vulkan"), N_("OpenGL")], text: N_("Captura jogos Vulkan e OpenGL com pouco custo") },
      { name: "obs-websocket", origin: "flathub", id: "com.obsproject.Studio.Plugin.WebSocket", tags: [N_("plugin do OBS"), N_("Stream Deck")], text: N_("Controle do OBS pela rede, usado pelo StreamController") },
      { name: "DistroAV", origin: "flathub", id: "com.obsproject.Studio.Plugin.DistroAV", tags: [N_("plugin do OBS"), N_("NDI"), N_("vídeo pela rede")], text: N_("Vídeo e áudio pela rede local com NDI; inclui o runtime NDI, que é proprietário") },
      { name: "obs-gstreamer", origin: "flathub", id: "com.obsproject.Studio.Plugin.Gstreamer", tags: [N_("plugin do OBS")], text: N_("Fontes e codificadores do GStreamer no OBS") },
      { name: "StreamController", origin: "flathub", id: "com.core447.StreamController", logo: "com.core447.StreamController", tags: [N_("Stream Deck")], text: N_("Configura o Elgato Stream Deck") },
      { name: "QPrompt", origin: "flathub", id: "com.cuperino.qprompt", logo: "com.cuperino.qprompt", tags: [N_("teleprompter")], text: N_("Teleprompter para gravar e apresentar") },
      { name: "GPU Screen Recorder", origin: "flathub", id: "com.dec05eba.gpu_screen_recorder", logo: "com.dec05eba.gpu_screen_recorder", tags: [N_("gravar jogos"), N_("replay")], text: N_("Grava jogos pela placa de vídeo, com replay instantâneo") },
      { name: "Kooha", origin: "flathub", id: "io.github.seadve.Kooha", logo: "io.github.seadve.Kooha", tags: [N_("gravar a tela")], text: N_("Gravação de tela simples, para quem não precisa do OBS") },
    ],
  },
  {
    // vega#197: editar e publicar. Apps conferidos no Flathub em 12/11/2026.
    id: "publish-video",
    title: N_("Editar e publicar"),
    tasks: ["edit"],
    apps: [
      { name: "LosslessCut", origin: "flathub", id: "no.mifi.losslesscut", logo: "no.mifi.losslesscut", tags: [N_("cortar vídeo"), N_("sem recodificar")], text: N_("Corta vídeos sem recodificar, em segundos") },
      { name: "Video Trimmer", origin: "flathub", id: "org.gnome.gitlab.YaLTeR.VideoTrimmer", logo: "org.gnome.gitlab.YaLTeR.VideoTrimmer", tags: [N_("cortar vídeo")], text: N_("Corta o começo e o fim de um vídeo") },
      { name: "Pitivi", origin: "flathub", id: "org.pitivi.Pitivi", logo: "org.pitivi.Pitivi", tags: [N_("editor de vídeo")], text: N_("Editor de vídeo simples") },
      { name: "Buzz", origin: "flathub", id: "io.github.chidiwilliams.Buzz", logo: "io.github.chidiwilliams.Buzz", tags: [N_("legendas"), N_("transcrição"), N_("Whisper")], text: N_("Transcreve e traduz áudio e vídeo offline, com o Whisper, e gera legendas") },
      { name: "Speech Note", origin: "flathub", id: "net.mkiol.SpeechNote", logo: "net.mkiol.SpeechNote", tags: [N_("transcrição"), N_("ditado"), N_("leitura em voz alta")], text: N_("Fala para texto e texto para fala, offline") },
      { name: "Aegisub", origin: "flathub", id: "org.aegisub.Aegisub", logo: "org.aegisub.Aegisub", tags: [N_("legendas")], text: N_("Ajusta tempo e estilo das legendas") },
      { name: "Subtitle Composer", origin: "flathub", id: "org.kde.subtitlecomposer", logo: "org.kde.subtitlecomposer", tags: [N_("legendas")], text: N_("Editor de legendas com forma de onda do áudio") },
      { name: "Gaupol", origin: "flathub", id: "io.otsaloma.gaupol", logo: "io.otsaloma.gaupol", tags: [N_("legendas")], text: N_("Editor de legendas simples") },
      { name: "Upscayl", origin: "flathub", id: "org.upscayl.Upscayl", logo: "org.upscayl.Upscayl", tags: [N_("IA"), N_("aumentar resolução"), N_("miniaturas")], text: N_("Aumenta a resolução de imagens com IA local") },
      { name: "Glaxnimate", origin: "flathub", id: "org.kde.glaxnimate", logo: "org.kde.glaxnimate", tags: [N_("animação vetorial"), N_("Lottie")], text: N_("Animação vetorial e Lottie, integrada ao Kdenlive") },
      { name: "Synfig Studio", origin: "flathub", id: "org.synfig.SynfigStudio", logo: "org.synfig.SynfigStudio", tags: [N_("animação 2D")], text: N_("Animação 2D vetorial") },
      { name: "Natron", origin: "flathub", id: "fr.natron.Natron", logo: "fr.natron.Natron", tags: [N_("composição"), N_("efeitos visuais")], text: N_("Composição e efeitos visuais (VFX)") },
      { name: "Flameshot", origin: "flathub", id: "org.flameshot.Flameshot", logo: "org.flameshot.Flameshot", tags: [N_("captura de tela")], text: N_("Captura de tela com anotações") },
      { name: "Gradia", origin: "flathub", id: "be.alexandervanhee.gradia", logo: "be.alexandervanhee.gradia", tags: [N_("captura de tela")], text: N_("Deixa capturas de tela prontas para publicar") },
      { name: "Pinta", origin: "flathub", id: "com.github.PintaProject.Pinta", logo: "com.github.PintaProject.Pinta", tags: [N_("editor de imagens")], text: N_("Edição rápida de imagens") },
      { name: "RawTherapee", origin: "flathub", id: "com.rawtherapee.RawTherapee", logo: "com.rawtherapee.RawTherapee", tags: [N_("RAW"), N_("fotografia")], text: N_("Revelação de fotos RAW") },
      { name: "Ear Tag", origin: "flathub", id: "app.drey.EarTag", logo: "app.drey.EarTag", tags: [N_("metadados"), N_("tags de áudio")], text: N_("Edita os metadados de arquivos de áudio") },
      { name: "Parabolic", origin: "flathub", id: "org.nickvision.tubeconverter", logo: "org.nickvision.tubeconverter", tags: [N_("baixar vídeo")], text: N_("Baixa vídeos que você publicou para arquivo") },
    ],
  },
  {
    // vega#198: áudio e podcast. O Audacity está em Vídeo, áudio e gravação.
    id: "podcast",
    title: N_("Áudio e podcast"),
    tasks: ["record", "edit"],
    apps: [
      { name: "Easy Effects", origin: "flathub", id: "com.github.wwmm.easyeffects", logo: "com.github.wwmm.easyeffects", tags: [N_("redução de ruído"), N_("microfone")], text: N_("Limpa a voz do microfone: redução de ruído, compressor e equalizador") },
      // Perfil "Voz para gravação" (backend/easyeffects_presets.rs): passa-alta,
      // RNNoise com detecção de voz, compressor, equalizador e limitador.
      { name: "Voz para gravação", origin: "preset", id: "easyeffects-voice", presetName: "Voz para gravação", tags: [N_("Easy Effects"), N_("microfone"), N_("redução de ruído")], text: N_("Perfil do Easy Effects para o microfone: tira ruído, nivela e deixa a voz clara") },
      { name: "qpwgraph", origin: "official", id: "qpwgraph", logo: "org.rncbc.qpwgraph", tags: [N_("roteamento de áudio"), N_("PipeWire")], text: N_("Liga as saídas e entradas de áudio do PipeWire, por exemplo para mandar o jogo e a chamada separados ao OBS") },
      { name: "Helvum", origin: "official", id: "helvum", logo: "org.pipewire.Helvum", tags: [N_("roteamento de áudio"), N_("PipeWire")], text: N_("Roteamento de áudio do PipeWire, mais simples") },
      { name: "Ardour", origin: "official", id: "ardour", logo: "org.ardour.Ardour", tags: [N_("estúdio"), N_("gravação multipista"), N_("DAW")], text: N_("Estúdio de gravação e mixagem multipista") },
      { name: "Tenacity", origin: "flathub", id: "org.tenacityaudio.Tenacity", logo: "org.tenacityaudio.Tenacity", tags: [N_("editor de áudio"), N_("podcast")], text: N_("Gravação e edição de áudio, derivado do Audacity") },
      { name: "LMMS", origin: "flathub", id: "io.lmms.LMMS", logo: "io.lmms.LMMS", tags: [N_("produção musical"), N_("trilha sonora")], text: N_("Produção musical: batidas, sintetizadores e trilhas") },
      { name: "Mixxx", origin: "flathub", id: "org.mixxx.Mixxx", logo: "org.mixxx.Mixxx", tags: [N_("DJ"), N_("live")], text: N_("Mixagem para DJs e lives") },
      { name: "LSP Plugins", origin: "official", id: "lsp-plugins", tags: [N_("plugins de áudio"), N_("efeitos")], text: N_("Efeitos de áudio profissionais para o Ardour e outros programas") },
    ],
  },
  {
    // vega#217: produção musical, inspirada no Ubuntu Studio (vega#216). O RPM
    // do Leap vem primeiro quando existe; senão, o Flathub. O cartão do topo
    // liga o modo estúdio (perfis do vegad, software/studio-mode.js). Ardour,
    // LMMS, Mixxx, qpwgraph, Helvum e LSP Plugins também estão em Áudio e
    // podcast; a busca mostra cada app uma vez só.
    id: "music",
    title: N_("Música"),
    studio: true,
    tasks: ["record", "edit"],
    apps: [
      { name: "Ardour", origin: "official", id: "ardour", logo: "org.ardour.Ardour", tags: [N_("DAW"), N_("gravação multipista"), N_("plugins RPM")], text: N_("Estúdio de gravação e mixagem multipista; usa os plugins RPM, como o LSP Plugins") },
      { name: "Qtractor", origin: "official", id: "qtractor", logo: "org.rncbc.qtractor", tags: [N_("DAW"), N_("MIDI"), N_("plugins RPM")], text: N_("Gravação de áudio e MIDI multipista, leve; usa os plugins RPM") },
      { name: "LMMS", origin: "flathub", id: "io.lmms.LMMS", logo: "io.lmms.LMMS", tags: [N_("produção musical"), N_("batidas"), N_("plugins Flatpak")], text: N_("Batidas, sintetizadores e trilhas; usa os plugins Flatpak abaixo") },
      { name: "Mixxx", origin: "flathub", id: "org.mixxx.Mixxx", logo: "org.mixxx.Mixxx", tags: [N_("DJ")], text: N_("Mixagem para DJs, com controladoras") },
      { name: "ZynAddSubFX", origin: "official", id: "zynaddsubfx", tags: [N_("sintetizador")], text: N_("Sintetizador com muitos timbres prontos") },
      { name: "Qsynth", origin: "official", id: "qsynth", logo: "org.rncbc.qsynth", tags: [N_("sintetizador"), N_("SoundFont"), N_("teclado MIDI")], text: N_("Toca SoundFonts pelo FluidSynth, com teclado MIDI") },
      { name: "Surge XT", origin: "flathub", id: "org.surge_synth_team.surge-xt", logo: "org.surge_synth_team.surge-xt", tags: [N_("sintetizador")], text: N_("Sintetizador híbrido completo") },
      { name: "Bespoke Synth", origin: "flathub", id: "com.bespokesynth.BespokeSynth", logo: "com.bespokesynth.BespokeSynth", tags: [N_("sintetizador modular")], text: N_("Sintetizador modular para montar e tocar ao vivo") },
      { name: "Hydrogen", origin: "flathub", id: "org.hydrogenmusic.Hydrogen", logo: "org.hydrogenmusic.Hydrogen", tags: [N_("bateria eletrônica")], text: N_("Bateria eletrônica e sequenciador de padrões") },
      { name: "Polyphone", origin: "flathub", id: "com.polyphone_soundfonts.polyphone", logo: "com.polyphone_soundfonts.polyphone", tags: [N_("SoundFont"), N_("sampler")], text: N_("Cria e edita SoundFonts") },
      { name: "Guitarix", origin: "flathub", id: "org.guitarix.Guitarix", logo: "org.guitarix.Guitarix", tags: [N_("guitarra"), N_("amplificador virtual")], text: N_("Amplificador e pedais virtuais para guitarra") },
      { name: "MuseScore", origin: "official", id: "musescore", tags: [N_("partitura")], text: N_("Escreve, toca e imprime partituras") },
      { name: "SuperCollider", origin: "official", id: "supercollider", tags: [N_("programação musical"), N_("live coding")], text: N_("Linguagem para síntese e composição algorítmica") },
      { name: "Csound", origin: "official", id: "csound", tags: [N_("programação musical")], text: N_("Linguagem clássica de síntese sonora") },
      { name: "Sonic Pi", origin: "flathub", id: "net.sonic_pi.SonicPi", logo: "net.sonic_pi.SonicPi", tags: [N_("live coding"), N_("ensino de música")], tasks: ["record", "edit", "study"], text: N_("Programa música ao vivo; ótimo para aprender") },
      { name: "Pure Data", origin: "flathub", id: "info.puredata.Pd", logo: "info.puredata.Pd", tags: [N_("programação musical visual")], text: N_("Programação musical visual, por blocos") },
      { name: "Carla", origin: "flathub", id: "studio.kx.carla", logo: "studio.kx.carla", tags: [N_("rack de plugins"), N_("plugins Flatpak")], text: N_("Rack de plugins: abre e liga plugins de áudio fora de uma DAW") },
      { name: "QjackCtl", origin: "official", id: "qjackctl", tags: [N_("JACK"), N_("conexões de áudio")], text: N_("Painel do JACK: conexões, transporte e latência") },
      { name: "qpwgraph", origin: "official", id: "qpwgraph", logo: "org.rncbc.qpwgraph", tags: [N_("conexões de áudio"), N_("PipeWire")], text: N_("Liga as saídas e entradas de áudio e MIDI do PipeWire") },
      { name: "Helvum", origin: "official", id: "helvum", logo: "org.pipewire.Helvum", tags: [N_("conexões de áudio"), N_("PipeWire")], text: N_("Conexões do PipeWire, mais simples") },
      { name: "JackTrip", origin: "official", id: "jacktrip", tags: [N_("tocar pela rede"), N_("ensaio remoto")], text: N_("Toca com outros músicos pela internet, com pouca latência") },
      { name: "Kid3", origin: "official", id: "kid3-qt", tags: [N_("etiquetas de áudio"), N_("metadados")], text: N_("Edita as etiquetas (título, artista, capa) de muitos arquivos de uma vez") },
    ],
  },
  {
    // vega#217: plugins. RPM e Flatpak não compartilham plugins: o Ardour e o
    // Qtractor (RPM) enxergam o LSP Plugins RPM; os apps Flatpak (LMMS,
    // Carla, Hydrogen...) enxergam as extensões org.freedesktop.LinuxAudio,
    // que o vegad instala nos ramos que esses apps declaram.
    id: "music-plugins",
    title: N_("Plugins de áudio"),
    pluginNote: true,
    tasks: ["record", "edit"],
    apps: [
      { name: "LSP Plugins", origin: "official", id: "lsp-plugins", tags: [N_("plugins RPM"), N_("efeitos")], text: N_("Efeitos profissionais para o Ardour e o Qtractor (RPM)") },
      { name: "x42 Plugins", origin: "flathub", id: "org.freedesktop.LinuxAudio.Plugins.x42Plugins", tags: [N_("plugins Flatpak"), N_("medidores"), N_("efeitos")], text: N_("Medidores, equalizador, compressor e mais, da x42") },
      { name: "ZAM Plugins", origin: "flathub", id: "org.freedesktop.LinuxAudio.Plugins.ZamPlugins", tags: [N_("plugins Flatpak"), N_("compressor")], text: N_("Compressores, equalizadores e saturação") },
      { name: "Dragonfly Reverb", origin: "flathub", id: "org.freedesktop.LinuxAudio.Plugins.DragonflyReverb", tags: [N_("plugins Flatpak"), N_("reverb")], text: N_("Reverbs de sala, salão e placa") },
      { name: "LSP (Flatpak)", origin: "flathub", id: "org.freedesktop.LinuxAudio.Plugins.LSP", tags: [N_("plugins Flatpak"), N_("efeitos")], text: N_("Os efeitos do LSP Plugins para os apps Flatpak") },
      { name: "Calf", origin: "flathub", id: "org.freedesktop.LinuxAudio.Plugins.Calf", tags: [N_("plugins Flatpak"), N_("efeitos"), N_("sintetizador")], text: N_("Efeitos e instrumentos clássicos") },
      { name: "SWH", origin: "flathub", id: "org.freedesktop.LinuxAudio.Plugins.swh", tags: [N_("plugins Flatpak"), N_("efeitos")], text: N_("Coleção de efeitos LADSPA/LV2 de Steve Harris") },
      { name: "TAP", origin: "flathub", id: "org.freedesktop.LinuxAudio.Plugins.TAP", tags: [N_("plugins Flatpak"), N_("efeitos")], text: N_("Efeitos de estúdio: reverb, eco, equalizador") },
      { name: "Guitarix (plugins)", origin: "flathub", id: "org.freedesktop.LinuxAudio.Plugins.Guitarix", tags: [N_("plugins Flatpak"), N_("guitarra")], text: N_("Os amplificadores e pedais do Guitarix como plugins") },
      { name: "Geonkick", origin: "flathub", id: "org.freedesktop.LinuxAudio.Plugins.Geonkick", tags: [N_("plugins Flatpak"), N_("bateria")], text: N_("Sintetizador de percussão (bumbo, caixa)") },
      { name: "Dexed", origin: "flathub", id: "org.freedesktop.LinuxAudio.Plugins.Dexed", tags: [N_("plugins Flatpak"), N_("sintetizador"), N_("DX7")], text: N_("Sintetizador FM no estilo do Yamaha DX7") },
    ],
  },
  {
    id: "graphics",
    title: N_("Imagem, fotos e 3D"),

    tasks: ["edit"],
    apps: [
      // ArtCraft: suíte livre (MIT/Apache) de alternativas ao Adobe, em fase
      // alfa, instalada pelo ArtCraft Launcher. O Vega instala o AppImage
      // oficial da release mais recente, conferido pelo SHA256SUMS da release
      // (backend/appimage_apps.rs); o launcher se atualiza sozinho.
      { name: "ArtCraft", origin: "appimage", id: "artcraft-launcher", text: N_("Suíte livre de alternativas ao Adobe (PhotoCraft, VectorCraft, PdfCraft e outros); em fase alfa") },
      { name: "GIMP", origin: "official", id: "gimp", logo: "org.gimp.GIMP", tags: [N_("alternativa ao Photoshop"), N_("editor de imagens")], text: N_("Edição de imagens") },
      { name: "Inkscape", origin: "official", id: "inkscape", logo: "org.inkscape.Inkscape", tags: [N_("alternativa ao Illustrator"), N_("vetor"), N_("SVG")], text: N_("Desenho vetorial") },
      { name: "Krita", origin: "official", id: "krita", logo: "org.kde.krita", tags: [N_("desenho"), N_("pintura digital")], text: N_("Pintura digital e ilustração") },
      { name: "Blender", origin: "official", id: "blender", logo: "org.blender.Blender", tags: [N_("modelagem 3D"), N_("animação")], text: N_("Modelagem 3D, animação e renderização") },
      { name: "darktable", origin: "official", id: "darktable", logo: "org.darktable.Darktable", tags: [N_("alternativa ao Lightroom"), N_("RAW")], text: N_("Revelação de fotos RAW") },
      { name: "Shotwell", origin: "official", id: "shotwell", logo: "org.gnome.Shotwell", text: N_("Organiza fotos por data, com ajustes rápidos") },
      { name: "digiKam", origin: "official", id: "digikam", logo: "org.kde.digikam", text: N_("Coleções grandes de fotos, com etiquetas e rostos") },
      { name: "FreeCAD", origin: "flathub", id: "org.freecad.FreeCAD", logo: "org.freecad.FreeCAD", tags: [N_("CAD"), N_("engenharia")], text: N_("Modelagem 3D paramétrica") },
      { name: "KiCad", origin: "official", id: "kicad", logo: "org.kicad.KiCad", tags: [N_("eletrônica"), N_("placa de circuito")], text: N_("Projeto de circuitos eletrônicos") },
    ],
  },
  {
    // vega#218: desenho e animação. Mesas digitalizadoras (Wacom, XP-Pen,
    // Huion) são configuradas pelo GNOME em Configurações → Mesa
    // digitalizadora; o xf86-input-wacom só serve à sessão X11.
    id: "drawing",
    title: N_("Desenho e animação"),
    tasks: ["edit"],
    apps: [
      { name: "MyPaint", origin: "flathub", id: "org.mypaint.MyPaint", logo: "org.mypaint.MyPaint", tags: [N_("pintura digital"), N_("mesa digitalizadora")], text: N_("Pintura com pincéis naturais, em tela infinita") },
      { name: "Pencil2D", origin: "flathub", id: "org.pencil2d.Pencil2D", logo: "org.pencil2d.Pencil2D", tags: [N_("animação 2D"), N_("desenho animado")], text: N_("Animação 2D quadro a quadro") },
      { name: "KColorChooser", origin: "official", id: "kcolorchooser", logo: "org.kde.kcolorchooser", tags: [N_("conta-gotas"), N_("paleta de cores")], text: N_("Seletor de cores, com conta-gotas na tela") },
      { name: "Skanlite", origin: "official", id: "skanlite", logo: "org.kde.skanlite", tags: [N_("scanner"), N_("digitalizar")], text: N_("Digitaliza desenhos e documentos no scanner") },
    ],
  },
  {
    // vega#219: complementa darktable, digiKam e Shotwell (Imagem, fotos e 3D).
    id: "photography",
    title: N_("Fotografia"),
    tasks: ["edit"],
    apps: [
      { name: "Hugin", origin: "official", id: "hugin", logo: "net.sourceforge.Hugin", tags: [N_("panorama")], text: N_("Junta várias fotos num panorama") },
      { name: "Entangle", origin: "official", id: "entangle", logo: "org.entangle_photo.Manager", tags: [N_("tethering"), N_("câmera no computador")], text: N_("Fotografa com a câmera ligada ao computador") },
      { name: "DisplayCAL", origin: "flathub", id: "net.displaycal.DisplayCAL", logo: "net.displaycal.DisplayCAL", tags: [N_("calibração de cor"), N_("colorímetro"), N_("perfil ICC")], text: N_("Calibra o monitor com colorímetro; o perfil é aplicado em Configurações → Cor") },
      { name: "PhotoCollage", origin: "flathub", id: "io.github.adrienverge.PhotoCollage", logo: "io.github.adrienverge.PhotoCollage", tags: [N_("colagem")], text: N_("Monta colagens de fotos") },
    ],
  },
  {
    // vega#220: o OpenLP tem muita demanda em igrejas no Brasil.
    id: "events",
    title: N_("Apresentações e eventos"),
    apps: [
      { name: "OpenLP", origin: "official", id: "OpenLP", tags: [N_("igreja"), N_("projeção"), N_("letras de músicas"), N_("culto")], text: N_("Projeta letras de músicas, versículos e slides em cultos e eventos") },
      { name: "Haruna", origin: "official", id: "haruna", logo: "org.kde.haruna", tags: [N_("reprodutor de vídeo")], text: N_("Reprodutor de vídeo para conferir e projetar") },
      { name: "Xjadeo", origin: "official", id: "xjadeo", tags: [N_("trilha sonora"), N_("Ardour")], tasks: ["edit"], text: N_("Mostra o vídeo sincronizado com o Ardour, para fazer a trilha") },
      { name: "QLC+", origin: "official", id: "qlcplus", tags: [N_("iluminação"), N_("DMX"), N_("mesa de luz")], text: N_("Controle de iluminação DMX para palcos e eventos") },
      { name: "K3b", origin: "official", id: "k3b", tags: [N_("gravar CD"), N_("gravar DVD")], text: N_("Grava CDs e DVDs") },
    ],
  },
  {
    // vega#221: Scribus e Calibre ficam em Escritório e anotações.
    id: "publishing",
    title: N_("Publicação e escrita"),
    tasks: ["edit"],
    apps: [
      { name: "FontForge", origin: "official", id: "fontforge", logo: "org.fontforge.FontForge", tags: [N_("criar fonte"), N_("tipografia")], text: N_("Cria e edita fontes") },
      { name: "gImageReader", origin: "flathub", id: "io.github.manisandro.gImageReader", logo: "io.github.manisandro.gImageReader", tags: [N_("OCR"), N_("PDF digitalizado")], text: N_("Extrai o texto de imagens e PDFs digitalizados (OCR); escolha o idioma Português no app") },
      { name: "PDF Arranger", origin: "official", id: "pdfarranger", logo: "com.github.jeromerobert.pdfarranger", tags: [N_("PDF"), N_("juntar PDF")], text: N_("Junta, separa e gira páginas de PDF") },
      { name: "Skribisto", origin: "flathub", id: "eu.skribisto.skribisto", logo: "eu.skribisto.skribisto", tags: [N_("escrever livro"), N_("roteiro")], tasks: ["edit", "study"], text: N_("Escrita de romances e roteiros, organizada por capítulos") },
    ],
  },
  {
    id: "office",
    title: N_("Escritório e anotações"),
    apps: [
      // Fontes TrueType da Microsoft (ms_fonts.rs): o Leap 16.1 não traz o
      // fetchmsttfonts; o Vega baixa, confere o SHA-512 e instala na conta.
      { name: "Fontes da Microsoft", origin: "fonts", id: "ms-core-fonts", tags: [N_("Arial"), N_("Times New Roman"), N_("Verdana"), N_("fontes")], tasks: ["edit", "study"], text: N_("Arial, Times New Roman, Verdana, Courier New e outras, para documentos que ficam iguais aos do Windows") },
      { name: "ONLYOFFICE", origin: "flathub", id: "org.onlyoffice.desktopeditors", tasks: ["edit", "study"], tags: [N_("alternativa ao Microsoft Office"), N_("Word"), N_("Excel"), N_("PowerPoint")], text: N_("Documentos, planilhas e apresentações") },
      // vega#212: IRPF do site da Receita, versão e SHA-256 fixados em
      // backend/receita_apps.rs; instala em ~/ProgramasRFB, sem senha.
      { name: "IRPF 2026", origin: "receita", id: "irpf2026", version: "1.5", tags: [N_("Imposto de Renda"), N_("declaração"), N_("Receita Federal")], text: N_("Declaração do Imposto de Renda 2026, do site da Receita Federal") },
      { name: "IRPF 2025", origin: "receita", id: "irpf2025", version: "1.8", tags: [N_("Imposto de Renda"), N_("declaração"), N_("retificação"), N_("Receita Federal")], text: N_("Declaração de 2025, para retificar a que já foi entregue") },
      { name: "WPS Office", origin: "flathub", id: "com.wps.Office", tasks: ["edit", "study"], tags: [N_("alternativa ao Microsoft Office"), N_("Word"), N_("Excel"), N_("PowerPoint"), N_("PDF")], text: N_("Documentos, planilhas, apresentações e PDF, com visual parecido com o do Office") },
      { name: "Obsidian", origin: "flathub", id: "md.obsidian.Obsidian", tasks: ["study"], tags: [N_("anotações"), N_("Markdown")], text: N_("Anotações em Markdown, com links entre as notas") },
      // vega#203: ProjectLibre do repo-oss (o GanttProject não está nos repositórios).
      { name: "ProjectLibre", origin: "official", id: "projectlibre", logo: "projectlibre", tags: [N_("gestão de projetos"), N_("Gantt"), N_("alternativa ao Microsoft Project")], text: N_("Cronogramas, gráficos de Gantt e recursos de projetos") },
      { name: "Planify", origin: "flathub", id: "io.github.alainm23.planify", logo: "io.github.alainm23.planify", tags: [N_("lista de tarefas")], text: N_("Tarefas, lembretes e projetos") },
      { name: "Calibre", origin: "official", id: "calibre", logo: "com.calibre_ebook.calibre", tasks: ["study"], tags: [N_("e-book"), N_("Kindle")], text: N_("Biblioteca e conversão de e-books") },
      { name: "Okular", origin: "official", id: "okular", logo: "org.kde.okular", tasks: ["study"], tags: [N_("PDF")], text: N_("Leitor de PDF com anotações") },
      { name: "Font Manager", origin: "official", id: "font-manager", logo: "com.github.FontManager.FontManager", tasks: ["edit"], tags: [N_("fontes"), N_("tipografia")], text: N_("Visualiza, compara, instala e organiza fontes") },
      { name: "Scribus", origin: "official", id: "scribus", logo: "net.scribus.Scribus", tasks: ["edit"], tags: [N_("diagramação"), N_("alternativa ao InDesign")], text: N_("Diagramação de revistas e folhetos") },
    ],
  },
  {
    // vega#203: sites como apps. Atalhos no menu que abrem o site oficial no
    // Chromium em modo app (backend/webapps.rs, vega-webapp), cada um com o
    // próprio perfil, sem o módulo de segurança dos bancos.
    id: "webapps",
    title: N_("Web apps"),
    apps: [
      { name: "Outlook", origin: "webapp", id: "outlook", logo: "lyra-webapp-outlook", tags: [N_("web app"), N_("Microsoft 365"), N_("e-mail")], text: N_("E-mail e calendário da Microsoft") },
      { name: "Word", origin: "webapp", id: "word", logo: "lyra-webapp-word", tags: [N_("web app"), N_("Microsoft 365"), N_("Office online")], text: N_("Documentos do Microsoft 365 no navegador") },
      { name: "Excel", origin: "webapp", id: "excel", logo: "lyra-webapp-excel", tags: [N_("web app"), N_("Microsoft 365"), N_("Office online"), N_("planilhas")], text: N_("Planilhas do Microsoft 365 no navegador") },
      { name: "Microsoft Teams", origin: "webapp", id: "teams", logo: "lyra-webapp-teams", tags: [N_("web app"), N_("Microsoft 365"), N_("reunião online"), N_("videoconferência")], text: N_("Chat e reuniões do Microsoft 365") },
      { name: "Power BI", origin: "webapp", id: "power-bi", logo: "lyra-webapp-power-bi", tags: [N_("web app"), N_("Microsoft 365"), N_("relatórios"), N_("dashboards")], text: N_("Relatórios e painéis de dados da Microsoft") },
      { name: "Gmail", origin: "webapp", id: "gmail", logo: "lyra-webapp-gmail", tags: [N_("web app"), N_("Google Workspace"), N_("e-mail")], text: N_("E-mail do Google") },
      { name: "Google Drive", origin: "webapp", id: "google-drive", logo: "lyra-webapp-google-drive", tags: [N_("web app"), N_("Google Workspace"), N_("arquivos na nuvem")], text: N_("Arquivos na nuvem do Google") },
      { name: "Google Agenda", origin: "webapp", id: "google-agenda", logo: "lyra-webapp-google-agenda", tags: [N_("web app"), N_("Google Workspace"), N_("Google Calendar"), N_("calendário")], text: N_("Calendário e compromissos do Google") },
      { name: "Google Docs", origin: "webapp", id: "google-docs", logo: "lyra-webapp-google-docs", tags: [N_("web app"), N_("Google Workspace"), N_("documentos")], text: N_("Documentos do Google no navegador") },
      { name: "Jira", origin: "webapp", id: "jira", logo: "lyra-webapp-jira", tags: [N_("web app"), N_("Atlassian"), N_("gestão de projetos")], text: N_("Tarefas e projetos de equipes, da Atlassian") },
      { name: "Confluence", origin: "webapp", id: "confluence", logo: "lyra-webapp-confluence", tags: [N_("web app"), N_("Atlassian"), N_("wiki"), N_("documentação")], text: N_("Wiki e documentação de equipes, da Atlassian") },
      { name: "Asana", origin: "webapp", id: "asana", logo: "lyra-webapp-asana", tags: [N_("web app"), N_("gestão de projetos"), N_("tarefas")], text: N_("Tarefas e projetos de equipes") },
      { name: "Trello", origin: "webapp", id: "trello", logo: "lyra-webapp-trello", tags: [N_("web app"), N_("kanban"), N_("tarefas")], text: N_("Quadros kanban para organizar tarefas") },
      { name: "monday.com", origin: "webapp", id: "monday", logo: "lyra-webapp-monday", tags: [N_("web app"), N_("gestão de projetos"), N_("quadros")], text: N_("Quadros de trabalho e projetos de equipes") },
      { name: "Notion", origin: "webapp", id: "notion", logo: "lyra-webapp-notion", tags: [N_("web app"), N_("anotações"), N_("wiki")], text: N_("Anotações, documentos e wikis") },
      { name: "Canva", origin: "webapp", id: "canva", logo: "lyra-webapp-canva", tags: [N_("web app"), N_("design"), N_("posts"), N_("apresentações")], text: N_("Design de posts, apresentações e materiais") },
      { name: "Figma", origin: "webapp", id: "figma", logo: "lyra-webapp-figma", tags: [N_("web app"), N_("design de interfaces"), N_("protótipos")], text: N_("Design de interfaces e protótipos") },
      { name: "WhatsApp", origin: "webapp", id: "whatsapp", logo: "lyra-webapp-whatsapp", tags: [N_("web app"), N_("WhatsApp Web"), N_("mensagens")], text: N_("WhatsApp Web numa janela própria") },
    ],
  },
  {
    // vega#211: assistente de certificado digital ICP-Brasil (A1 e A3).
    // Não é cartão de app: software.js desenha a seção com certificateSection().
    id: "certificate",
    title: N_("Certificado digital"),
    certificate: true,
    apps: [],
  },
  {
    // vega#210: módulo de segurança dos bancos (Warsaw) e guia por banco.
    // Não é cartão de app: software.js desenha a seção com bankSection().
    id: "banks",
    title: N_("Bancos"),
    bank: true,
    // Webapps: atalhos no menu que abrem o site oficial no Chromium em modo app
    // `logo`: ícone do banco, do site dele ou do Wikimedia Commons (decisão do
    // mantenedor em 15/11/2026: é só um atalho para o banco).
    // (backend/webapps.rs); o webapp liga o módulo de segurança (Warsaw)
    // antes de abrir o site e o desliga quando fecha. `warsaw: false`: banco
    // sem módulo (vega#224, WITHOUT_MODULE), abre só no Chromium.
    apps: [
      { name: "Banco do Brasil", origin: "webapp", id: "banco-do-brasil", logo: "lyra-banco-banco-do-brasil", tags: [N_("banco"), N_("internet banking")], text: N_("Site do banco numa janela própria; liga o módulo de segurança enquanto estiver aberto") },
      { name: "Caixa", origin: "webapp", id: "caixa", logo: "lyra-banco-caixa", tags: [N_("banco"), N_("internet banking")], text: N_("Site do banco numa janela própria; liga o módulo de segurança enquanto estiver aberto") },
      { name: "Itaú", origin: "webapp", id: "itau", logo: "lyra-banco-itau", tags: [N_("banco"), N_("internet banking")], text: N_("Site do banco numa janela própria; liga o módulo de segurança enquanto estiver aberto") },
      { name: "Sicredi", origin: "webapp", id: "sicredi", logo: "lyra-banco-sicredi", tags: [N_("banco"), N_("internet banking")], text: N_("Site do banco numa janela própria; liga o módulo de segurança enquanto estiver aberto") },
      { name: "Safra", origin: "webapp", id: "safra", logo: "lyra-banco-safra", tags: [N_("banco"), N_("internet banking")], text: N_("Site do banco numa janela própria; liga o módulo de segurança enquanto estiver aberto") },
      { name: "Banese", origin: "webapp", id: "banese", logo: "lyra-banco-banese", tags: [N_("banco"), N_("internet banking")], text: N_("Site do banco numa janela própria; liga o módulo de segurança enquanto estiver aberto") },
      { name: "Banco do Nordeste", origin: "webapp", id: "bnb", logo: "lyra-banco-bnb", tags: [N_("banco"), N_("internet banking")], text: N_("Site do banco numa janela própria; liga o módulo de segurança enquanto estiver aberto") },
      { name: "BRB", origin: "webapp", id: "brb", logo: "lyra-banco-brb", tags: [N_("banco"), N_("internet banking")], text: N_("Site do banco numa janela própria; liga o módulo de segurança enquanto estiver aberto") },
      { name: "Banco da Amazônia", origin: "webapp", id: "banco-da-amazonia", logo: "lyra-banco-banco-da-amazonia", tags: [N_("banco"), N_("internet banking")], text: N_("Site do banco numa janela própria; liga o módulo de segurança enquanto estiver aberto") },
      { name: "Bradesco", origin: "webapp", id: "bradesco", logo: "lyra-banco-bradesco", tags: [N_("banco"), N_("internet banking")], text: N_("Site do banco numa janela própria; liga o módulo de segurança enquanto estiver aberto") },
      { name: "Banrisul", origin: "webapp", id: "banrisul", logo: "lyra-banco-banrisul", tags: [N_("banco"), N_("internet banking")], text: N_("Site do banco numa janela própria; liga o módulo de segurança enquanto estiver aberto") },
      { name: "Santander", origin: "webapp", id: "santander", logo: "lyra-banco-santander", tags: [N_("banco"), N_("internet banking")], warsaw: false, text: N_("Internet banking pelo navegador, sem módulo de segurança; várias operações só existem no app") },
      { name: "Nubank", origin: "webapp", id: "nubank", logo: "lyra-banco-nubank", tags: [N_("banco"), N_("internet banking")], warsaw: false, text: N_("Pessoa física usa só o app do celular; o site atende as contas PJ. Sem módulo de segurança") },
      { name: "Sicoob", origin: "webapp", id: "sicoob", logo: "lyra-banco-sicoob", tags: [N_("banco"), N_("internet banking")], warsaw: false, text: N_("Sem módulo de segurança; para pagar e transferir, cadastre o computador com o código de liberação") },
      { name: "Inter", origin: "webapp", id: "inter", logo: "lyra-banco-inter", tags: [N_("banco"), N_("internet banking")], warsaw: false, text: N_("Sem módulo de segurança; o acesso pelo computador é confirmado no app do celular (i-Safe)") },
      { name: "C6 Bank", origin: "webapp", id: "c6", logo: "lyra-banco-c6", tags: [N_("banco"), N_("internet banking")], warsaw: false, text: N_("Pessoa física usa só o app do celular; o Web Banking do C6 Empresas é só para Windows e Mac") },
      { name: "BTG Pactual", origin: "webapp", id: "btg", logo: "lyra-banco-btg", tags: [N_("banco"), N_("internet banking")], warsaw: false, text: N_("Sem módulo de segurança; o acesso costuma ser pelo app do celular") },
    ],
  },
  {
    // vega#214: gov.br e assinatura de documentos. Os sites são webapps no
    // Chromium, que lê o certificado configurado em Certificado digital; o
    // Assinador Serpro é instalado na conta com o Java do Leap
    // (backend/signers.rs). `guide`: banner com o caminho para assinar um PDF.
    id: "government",
    title: N_("Governo"),
    guide: {
      icon: "key",
      title: N_("Assinar um PDF no Lyra"),
      text: N_("Com conta gov.br prata ou ouro, use a Assinatura gov.br: é gratuita e não instala nada. Com certificado ICP-Brasil (A1 ou A3, configurado em Certificado digital), use o Assinador Serpro ou o Okular (Ferramentas → Assinar digitalmente). Para conferir a assinatura de um documento, use o Verificador do ITI."),
    },
    apps: [
      { name: "gov.br", origin: "webapp", id: "gov-br", logo: "lyra-webapp-gov-br", tags: [N_("web app"), N_("governo"), N_("serviços públicos")], text: N_("Serviços do governo federal com a sua conta gov.br; o nível ouro pode usar o certificado digital") },
      { name: "Assinatura gov.br", origin: "webapp", id: "assinatura-gov-br", logo: "lyra-webapp-gov-br", tags: [N_("web app"), N_("assinar PDF"), N_("assinatura eletrônica")], text: N_("Assina documentos de graça com a conta gov.br prata ou ouro, sem instalar nada") },
      { name: "Verificador do ITI", origin: "webapp", id: "verificador-iti", logo: "lyra-webapp-gov-br", tags: [N_("web app"), N_("validar assinatura"), N_("ICP-Brasil")], text: N_("Confere se a assinatura digital de um documento é válida") },
      { name: "Assinador Serpro", origin: "signer", id: "assinador-serpro", logo: "lyra-assinador-serpro", version: "2.7.0", tags: [N_("assinar PDF"), N_("certificado digital"), N_("ICP-Brasil")], text: N_("Assina e valida documentos com certificado ICP-Brasil A1 ou A3; usado por vários sites do governo") },
      { name: "Okular", origin: "official", id: "okular", logo: "org.kde.okular", tags: [N_("assinar PDF"), N_("certificado digital")], text: N_("Leitor de PDF que assina com o certificado digital configurado no Lyra") },
    ],
  },
  {
    id: "games",
    title: N_("Jogos"),

    tasks: ["play"],
    apps: [
      { name: "Steam", origin: "flathub", id: "com.valvesoftware.Steam", text: N_("Loja e biblioteca de jogos") },
      { name: "Heroic", origin: "flathub", id: "com.heroicgameslauncher.hgl", logo: "com.heroicgameslauncher.hgl", tags: [N_("Epic Games"), N_("GOG")], text: N_("Jogos da Epic Games e da GOG") },
      { name: "Lutris", origin: "official", id: "lutris", logo: "net.lutris.Lutris", text: N_("Vários lançadores e emuladores num só lugar") },
      { name: "Bottles", origin: "flathub", id: "com.usebottles.bottles", logo: "com.usebottles.bottles", text: N_("Programas e jogos do Windows") },
      { name: "Prism Launcher", origin: "flathub", id: "org.prismlauncher.PrismLauncher", logo: "org.prismlauncher.PrismLauncher", tags: [N_("Minecraft")], text: N_("Minecraft") },
      { name: "ProtonUp-Qt", origin: "flathub", id: "net.davidotek.pupgui2", logo: "net.davidotek.pupgui2", text: N_("Versões extras do Proton e do Wine") },
    ],
  },
  {
    id: "utilities",
    title: N_("Utilitários"),
    apps: [
      { name: "Bitwarden", origin: "flathub", id: "com.bitwarden.desktop", tags: [N_("senhas")], text: N_("Gerenciador de senhas") },
      { name: "KeePassXC", origin: "official", id: "keepassxc", logo: "org.keepassxc.KeePassXC", tags: [N_("senhas")], text: N_("Cofre de senhas offline") },
      { name: "Dropbox", origin: "flathub", id: "com.dropbox.Client", tags: [N_("nuvem"), N_("sincronizar arquivos")], text: N_("Sincroniza arquivos com a nuvem") },
      { name: "Nextcloud", origin: "official", id: "nextcloud-desktop", tags: [N_("nuvem"), N_("sincronizar arquivos")], text: N_("Cliente de sincronização do Nextcloud") },
      { name: "qBittorrent", origin: "official", id: "qbittorrent", logo: "org.qbittorrent.qBittorrent", tags: [N_("torrent")], text: N_("Downloads por torrent") },
      { name: "AnyDesk", origin: "flathub", id: "com.anydesk.Anydesk", tags: [N_("alternativa ao TeamViewer"), N_("acesso remoto")], text: N_("Acesso remoto") },
      { name: "RustDesk", origin: "flathub", id: "com.rustdesk.RustDesk", tags: [N_("acesso remoto")], text: N_("Acesso remoto de código aberto") },
      { name: "LinuxToys", origin: "official", id: "linuxtoys", logo: "linuxtoys", text: N_("Ajustes e instaladores prontos para o Linux, num só lugar") },
      { name: "GNOME Boxes", origin: "official", id: "gnome-boxes", logo: "org.gnome.Boxes", tags: [N_("máquina virtual")], text: N_("Máquinas virtuais simples") },
      { name: "Mission Center", origin: "flathub", id: "io.missioncenter.MissionCenter", logo: "io.missioncenter.MissionCenter", tags: [N_("gerenciador de tarefas")], text: N_("Monitor de CPU, memória, disco e GPU") },
      { name: "Extension Manager", origin: "flathub", id: "com.mattjakeman.ExtensionManager", logo: "com.mattjakeman.ExtensionManager", text: N_("Busca e instala extensões do GNOME") },
      { name: "Flatseal", origin: "flathub", id: "com.github.tchx84.Flatseal", logo: "com.github.tchx84.Flatseal", text: N_("Permissões dos aplicativos Flatpak") },
    ],
  },
];
