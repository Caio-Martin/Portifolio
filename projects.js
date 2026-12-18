// Fonte única dos projetos. Execute npm run generate:projects após editar.
window.portfolioProjects = [
  {
    title: "WinGet Toolkit",
    category: "Projeto publicado",
    year: "2026",
    summary: "Site que monta o instalador dos programas de um PC novo: a pessoa marca os apps e baixa um .exe, .bat, PowerShell ou arquivo do winget. São 81 programas testados em VM, busca nos 16,8 mil pacotes do winget e um instalador em Go com janela de progresso.",
    image: "lib/img/winget-card.jpg",
    imageAlt: "Arte do WinGet Toolkit: PC formatado? Tudo instalado em um clique, com uma janela do instalador mostrando ícones de programas e a barra de progresso",
    url: "projeto-winget-toolkit.html",
    cta: "Conhecer o projeto",
    tags: ["JavaScript", "Go", "winget", "GitHub Actions"]
  },
  {
    title: "SIEM Wazuh com UniFi",
    category: "Segurança em operação",
    year: "2026",
    summary: "Wazuh como SIEM do homelab: recebe os logs dos servidores e da rede UniFi, com decoders e regras próprias, dashboard dedicado e bloqueio automático no firewall do gateway quando um IP de fora ataca.",
    image: "lib/img/wazuh-card.jpg",
    imageAlt: "Arte do projeto: logos do Wazuh e da UniFi, o texto Ataque na rede? O SIEM vê e bloqueia sozinho, e uma janela do dashboard com 198 alertas e um IP bloqueado pelo Active Response",
    url: "projeto-wazuh-siem.html",
    cta: "Conhecer o projeto",
    tags: ["Wazuh", "SIEM", "UniFi", "Python"]
  },
  {
    title: "Homelab Proxmox",
    category: "Infraestrutura em operação",
    year: "2026",
    summary: "Cluster de dois servidores com Proxmox VE 9 e um QDevice como terceiro voto, para o cluster continuar de pé quando o nó principal cai. Os serviços saem para a internet pelo Cloudflare Tunnel, sem nenhuma porta aberta no roteador.",
    image: "lib/img/homelab-arquitetura.jpg",
    imageAlt: "Diagrama do homelab com os dois nós Proxmox, o QDevice e o túnel da Cloudflare",
    url: "projeto-homelab.html",
    cta: "Conhecer o projeto",
    tags: ["Proxmox", "Corosync", "Cloudflare Tunnel", "Linux"]
  },
  {
    title: "Portfólio profissional",
    category: "Projeto publicado",
    year: "2026",
    summary: "Site estático com identidade própria, navegação responsiva, tema claro e escuro, formulário de contato e publicação automatizada no GitHub Pages.",
    image: "lib/img/portfolio-card.jpg",
    imageAlt: "Arte do portfólio: do commit ao ar, sem deploy manual, com o site aberto num navegador e o caminho Git, GitHub Actions, GitHub Pages e Cloudflare",
    url: "projeto-portfolio.html",
    cta: "Conhecer o projeto",
    tags: ["HTML", "CSS", "JavaScript", "GitHub Actions"]
  },
  {
    title: "Cluster de virtualização Proxmox",
    category: "Cloud e virtualização",
    year: "Estudo planejado",
    summary: "Escopo proposto: explorar máquinas virtuais, backups e snapshots com Proxmox e Azure. A implementação e os resultados ainda não estão documentados.",
    image: "lib/img/thumb-dashboard.jpg",
    imageAlt: "Imagem ilustrativa de um painel de monitoramento",
    status: "planned",
    tags: ["Proxmox", "Azure", "Windows Server"]
  },
  {
    title: "Rede corporativa Ubiquiti",
    category: "Redes",
    year: "Estudo planejado",
    summary: "Escopo proposto: estudar segmentação por VLANs, Wi-Fi corporativo e monitoramento com equipamentos UniFi. Ainda não há um caso de implantação publicado.",
    image: "lib/img/thumb-automation.jpg",
    imageAlt: "Imagem ilustrativa de trabalho em um computador",
    status: "planned",
    tags: ["Ubiquiti", "UniFi", "VLAN"]
  },
  {
    title: "Hardening, firewall e automação",
    category: "Segurança e automação",
    year: "Estudo planejado",
    summary: "Escopo proposto: estudar proteção de servidores Linux, políticas de firewall e automações com n8n. Os procedimentos e as evidências serão adicionados após a execução.",
    image: "lib/img/thumb-site.jpg",
    imageAlt: "Imagem ilustrativa de planejamento de um projeto",
    status: "planned",
    tags: ["Firewall", "Linux", "n8n"]
  }
];
