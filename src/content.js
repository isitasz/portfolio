
export const content = {
  "settings": { "contactEndpoint": "" },
  "profile": {
    "name": "Isabella Camillo",
    "pronouns": "any pronouns",
    "birthday": "april 02",
    "location": "Sorocaba, Brasil",
    "bio": "Oi, eu sou a Isa! Sou estudante de Ciência da Computação na UFSCar, com interesse em sistemas, infraestrutura e desenvolvimento backend. \n Gosto de entender como as coisas funcionam por baixo da abstração, então tenho uma tendência a ir *um pouquinho* mais fundo do que precisaria no que me interessa. Pelo menos acabo com uma grande bagagem pra inventar coisas do zero também... \n Talvez você ache meu gosto estético um pouco ultrapassado, mas eu prometo que consigo modernizar quando precisa!! Só procuro não precisar rs.",
    "meet": "Engenharia de sistemas e infraestrutura de software.",
    "interests": {
      "um": "Protocolos de rede, arquiteturas distribuídas e tolerância a falhas.",
      "dois": "Automação, conteinerização, orquestração e computação em nuvem.",
      "tres": "Sistemas seguros, arquitetura backend e otimização de desempenho."
    },
    "skills": [
      "Tom",
      "Python",
      "C++",
      "Rust",
      "Java",
      "SQL",
      "Bash",
      "Git",
    ],
    "socials": [
      [
        "LinkedIn",
        "https://www.linkedin.com/in/isa-camillo/"
      ],
      [
        "Github",
        "https://github.com/isitasz"
      ],
      [
        "Email",
        "mailto:isacamillo@proton.me"
      ]
    ]
  },
  "faq": [
    {
      "id": "1",
      "question": "Com o quê esse website é feito?",
      "answer": "Este portfólio foi desenvolvido com React e Vite, usando JavaScript/JSX e CSS."
    },
    {
      "id": "2",
      "question": "Como eu abro e interajo com os aplicativos?",
      "answer": "Clique duplo em qualquer icon vai abrir uma aplicação. Você pode interagir como uma OS real."
    },
    {
      "id": "3",
      "question": "As mudanças ficam salvas quando fecho os aplicativos?",
      "answer": "Sim! O Notepad e Paint guardam o estado atual com localStorage."
    },
    {
      "id": "4",
      "question": "Você está disponível para freelances ou empregos?",
      "answer": "Sim! Sinta-se a vontade para entrar em contato caso tenha uma proposta."
    },
    {
      "id": "5",
      "question": "Qual a inspiração do site?",
      "answer": "Eu amo a estética 'old web' tanto quanto amo roxo. Elementos anos 2000 são uma grande inspiração pra mim."
    },
    {
      "id": "6",
      "question": "O que você gosta de fazer quando não está codando?",
      "answer": "Dificilmente não estou codando... Mas gosto de jogar VNs e JRPGs, rpg de mesa e assistir animes."
    },
    {
      "id": "7",
      "question": "Qual seu jogo retrô favorito?",
      "answer": "Donkey Kong Country 3, mas Sonic 3 & Knuckles fica bem próximo."
    }
  ],
  "projects": [
    {
      "id": "revarchol",
      "title": "Revarchol",
      "category": "Systems",
      "thumbnail": "/projects/thumbnails/revarchol.jpg",
      "type": "modal",
      "subtitleTags": [
        "Shell",
        "Python",
        "Lua"
      ],
      "featuredText": "um ambiente desktop Linux para o Arch, inspirado em Disco Elysium.",
      "description": "oferece uma barra lateral vertical, um painel superior que aparece ao passar o mouse, um executador de aplicativos, notificações, calendário, controles de rede e Bluetooth, seleção de papel de parede, capturas de tela e um tema integrado para GTK e Rofi.",
      "mediaType": "gif",
      "mediaUrl": "/projects/gifs/revarchol.gif",
      "repoUrl": "https://github.com/isitasz/revarchol"
    },
    {
      "id": "nyx-browser",
      "title": "Nyx Browser",
      "category": "Systems",
      "thumbnail": "/projects/thumbnails/nyx.jpg",
      "type": "modal",
      "subtitleTags": [
        "C++",
        "JavaScript",
        "CSS",
        "Bash"
      ],
      "featuredText": "projeto de navegador com modificações no código-fonte.",
      "description": "um fork pessoal do Firefox, compilado a partir do código-fonte e desenvolvido por meio de customizações do navegador, aprimoramentos de privacidade e modificações com foco em segurança.",
      "mediaType": "gif",
      "mediaUrl": "/projects/gifs/ip.gif",
      "repoUrl": "https://github.com/isitasz/nyx-browser"
    },
    {
      "id": "authopsy",
      "title": "Authopsy",
      "category": "Systems",
      "thumbnail": "/projects/thumbnails/authopsy.jpg",
      "type": "modal",
      "subtitleTags": [
        "Python",
        "HTML"
      ],
      "featuredText": "uma ferramenta CLI em python pra performar uma 'autópsia' em logs de autenticação SSH.",
      "description": "ele agrupa tentativas falhas de login por IP, destaca fontes com número de falhas estranhamente alto ou tentando muitas contas, e identifica períodos de atividade suspeitas.",
      "mediaType": "gif",
      "mediaUrl": "/projects/gifs/authopsy.gif",
      "repoUrl": "https://github.com/isitasz/authopsy"
    },
    {
      "id": "bytebite",
      "title": "ByteBite",
      "category": "Systems",
      "thumbnail": "/projects/thumbnails/bytebite.jpg",
      "type": "modal",
      "subtitleTags": [
        "C"
      ],
      "featuredText": "um projeto acadêmico de gerenciamento de pedidos para uma lanchonete.",
      "description": "uma pequena aplicação desenvolvida para auxiliar no gerenciamento de uma lanchonete, permitindo organizar os itens do cardápio e controlar os pedidos realizados pelos clientes.",
      "mediaType": "gif",
      "mediaUrl": "/projects/gifs/bytebite.gif",
      "repoUrl": "https://github.com/isitasz/bytebite"
    },
    {
      "id": "entrylvl",
      "title": "EntryLVL",
      "category": "Systems",
      "thumbnail": "/projects/thumbnails/entry.jpg",
      "type": "modal",
      "subtitleTags": [
        "Python",
        "HTML"
      ],
      "featuredText": "um projeto acadêmico de sistema web para controle de visitas em condomínios.",
      "description": "protótipo web para cadastro, autorização e controle de entrada e saída de visitantes em condomínios. implementa regras de negócio centralizadas na classe PortariaFacade, utilizando o padrão de projeto GoF Facade.",
      "mediaType": "gif",
      "mediaUrl": "/projects/gifs/ip.gif",
      "repoUrl": "https://github.com/isitasz/entrylvl"
    },
    {
      "id": "afterword",
      "title": "Afterword",
      "category": "Data",
      "thumbnail": "/projects/thumbnails/afterword.jpg",
      "type": "modal",
      "subtitleTags": [
        "Python",
        "HTML"
      ],
      "featuredText": "gerenciador de mídia em nuvem para catalogar, acompanhar e analisar o consumo de livros, jogos, filmes e animes.",
      "description": "evolui uma aplicação desktop local em C# para uma arquitetura web desacoplada e orientada a APIs, com PostgreSQL como banco de dados central. desenvolvido como base para um pipeline automatizado de ELT com dbt e uma plataforma de análise de hábitos de consumo de mídia.",
      "mediaType": "gif",
      "mediaUrl": "/projects/gifs/afterword.gif",
      "repoUrl": "https://github.com/isitasz/afterword"
    },
    {
      "id": "thoughtdump",
      "title": "ThoughtDump",
      "category": "Random",
      "thumbnail": "/projects/thumbnails/thoughtdump.jpg",
      "type": "modal",
      "subtitleTags": [
        "Python",
        "HTML"
      ],
      "featuredText": "caderno digital pessoal para reunir anotações técnicas, referências e aprendizados.",
      "description": "utiliza GitHub Actions para automatizar a geração e publicação do site a cada atualização na branch main. um espaço para registrar coisas que aprendi, referências úteis e anotações que provavelmente esqueceria se não escrevesse em algum lugar.",
      "mediaType": "gif",
      "mediaUrl": "/projects/gifs/thoughtdump.gif",
      "repoUrl": "https://github.com/isitasz/thoughtdump"
    }
  ],
  "tracks": [
    {
      "title": "Aquatic Ambience",
      "artist": "scizzie",
      "src": "/audio/aquatic-ambience.mp3"
    },
    {
      "title": "Home Menu",
      "artist": "alyzea",
      "src": "/audio/home-menu.mp3"
    },
    {
      "title": "Frutiger GUI",
      "artist": "temcandoanything",
      "src": "/audio/frutiger-gui.mp3"
    }
  ]
};
