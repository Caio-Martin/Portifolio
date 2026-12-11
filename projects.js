// Fonte única dos projetos. Execute npm run generate:projects após editar.
window.portfolioProjects = [
  {
    title: "Homelab e Cluster Proxmox",
    category: "Infraestrutura e DevOps",
    year: "2026",
    summary: "Infraestrutura física e virtualizada em produção com cluster Proxmox VE (2 nós), quórum distribuído via QDevice para alta disponibilidade e exposição de serviços segura através de Cloudflare Tunnel.",
    image: "lib/img/portfolio-home.jpg",
    imageAlt: "Visão geral da infraestrutura e dos servidores do homelab",
    url: "projeto-homelab.html",
    cta: "Conhecer o projeto",
    tags: ["Proxmox", "Cloudflare", "Alta Disponibilidade", "Linux"]
  },
  {
    title: "WinGet Toolkit",
    category: "Projeto publicado",
    year: "2026",
    summary: "Site que monta o instalador dos programas de um PC novo: a pessoa marca os apps e baixa um .exe, .bat, PowerShell ou arquivo do winget. São 81 programas testados em VM, busca nos 16,8 mil pacotes do winget e um instalador em Go com janela de progresso.",
    image: "lib/img/winget-home.jpg",
    imageAlt: "Página inicial do WinGet Toolkit com a busca, as categorias e os programas recomendados",
    url: "projeto-winget-toolkit.html",
    cta: "Conhecer o projeto",
    tags: ["JavaScript", "Go", "winget", "GitHub Actions"]
  },
  {
    title: "Portfólio profissional",
    category: "Projeto publicado",
    year: "2026",
    summary: "Site estático com identidade própria, navegação responsiva, tema claro e escuro, formulário de contato e publicação automatizada no GitHub Pages.",
    image: "lib/img/portfolio-home.jpg",
    imageAlt: "Página inicial do portfólio com a apresentação profissional, os botões de contato e a imagem de uma sala de servidores",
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
