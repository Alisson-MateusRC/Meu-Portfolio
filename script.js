const projetos = [
  {
    nome: "Conexão Escolar",
    descricao: "O Conexão Escolar é um projeto em desenvolvimento por mim e meu grupo de projeto integrador onde estamos criando um site de gestão escolar para escolas privadas. O projeto tem como finalidade o gerenciamento de escolas da rede particular e ele atuará na modernização e otimização do trabalho de cadastro e gerenciamento de informações como boletins, cadastros de alunos e professores, açém de facilitar a comunicação entre escola e responsáveis. Através de automatização de relatórios e boletins, sendo possível também o envio de notificações periódicas por e-mail e whatsapp aos pais ou responsáveis."
  },
  {
    nome: "Hunter Job",
    descricao: "Hunter Job é um projeto teórico desenvolvido por mim onde o site iria mostrar vagas de emprego, opções para enviar currículo e marcar entrevistas, além de filtrar empregos mais perto de casa, valores de salários desejados e vincular o quadro de vagas das empresas nele."
  }
];

const container = document.getElementById("lista-projetos");

projetos.forEach((projeto, index) => {
  const div = document.createElement("div");
  div.classList.add("card");

  div.style.animationDelay = `${index * 0.2}s`;

  div.innerHTML = `
    <h3>${projeto.nome}</h3>
    <p>${projeto.descricao}</p>
  `;

  container.appendChild(div);
});