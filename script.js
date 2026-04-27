let TEMPERATURE = 0.3;
let MAX_TOKENS = 90;

function rolarChat() {
  document.getElementById("chat-section").scrollIntoView({
    behavior: "smooth"
  });
}

function adicionarMensagem(texto, tipo) {
  const chat = document.getElementById("chat");

  const msg = document.createElement("div");
  msg.classList.add("mensagem", tipo);
  msg.innerHTML = texto;

  chat.appendChild(msg);
  chat.scrollTop = chat.scrollHeight;
}

function normalizar(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

function contarTokens(txt) {
  return txt.trim().split(/\s+/).filter(Boolean).length;
}

function limitarTokens(texto) {
  const palavras = texto.trim().split(/\s+/);
  if (palavras.length > MAX_TOKENS) {
    return palavras.slice(0, MAX_TOKENS).join(" ") + "...";
  }
  return texto;
}

function variacao(opcoes) {
  if (TEMPERATURE <= 0.3) {
    return opcoes[0];
  }
  const indice = Math.floor(Math.random() * opcoes.length);
  return opcoes[indice];
}

function respostaBot(pergunta) {
  const p = normalizar(pergunta);

  if (p.includes("matricula") || p.includes("inscricao") || p.includes("inscrever") || p.includes("fazer curso")) {
    return limitarTokens(
      variacao([
        `Para fazer matrícula no SENAI Diadema, você pode procurar a secretaria da unidade ou o portal oficial. Normalmente são necessários RG, CPF e comprovante escolar.`,
        `A matrícula pode ser feita na unidade com documentação básica e consulta de vagas.`,
        `Você pode se matricular no SENAI Diadema pela secretaria ou pelo portal oficial. Leve seus documentos e consulte a disponibilidade das turmas.`
      ])
    );
  }

  if (p.includes("curso") || p.includes("vagas") || p.includes("tecnico") || p.includes("turma")) {
    return limitarTokens(
      variacao([
        `Cursos técnicos que podem estar disponíveis: Desenvolvimento de Sistemas, Mecatrônica, Eletrotécnica, Logística e Automação Industrial. Consulte inscrições abertas na unidade.`,
        `A disponibilidade dos cursos depende do período. Consulte a secretaria para vagas abertas.`,
        `Os cursos técnicos variam conforme a época do ano. Verifique a oferta atual no SENAI Diadema.`
      ])
    );
  }

  if (p.includes("telefone") || p.includes("contato") || p.includes("numero") || p.includes("whatsapp")) {
    return limitarTokens(
      variacao([
        `Você pode consultar os canais oficiais do SENAI Diadema no portal da unidade ou com a secretaria.`,
        `O telefone e os canais de contato podem variar. Consulte o portal oficial do SENAI Diadema.`,
        `Para contato, o ideal é verificar a unidade SENAI Diadema, pois os números podem mudar por setor.`
      ])
    );
  }

  if (p.includes("documento") || p.includes("documentos") || p.includes("cpf") || p.includes("rg") || p.includes("comprovante")) {
    return limitarTokens(
      variacao([
        `Documentos normalmente pedidos: RG, CPF, comprovante escolar e comprovante de residência.`,
        `Geralmente são solicitados RG, CPF, comprovante de residência e comprovante escolar.`,
        `Para matrícula, normalmente você precisa de RG, CPF, comprovante de residência e escolaridade.`
      ])
    );
  }

  if (p.includes("horario") || p.includes("horário") || p.includes("funciona") || p.includes("atendimento")) {
    return limitarTokens(
      variacao([
        `Os horários podem variar por setor. Consulte a secretaria da unidade SENAI Diadema.`,
        `O horário depende do setor e da unidade. Vale confirmar diretamente com o SENAI Diadema.`,
        `Os horários de atendimento variam conforme a unidade. Consulte a secretaria do SENAI Diadema.`
      ])
    );
  }

  if (p.includes("valor") || p.includes("preco") || p.includes("preço") || p.includes("mensalidade") || p.includes("custa")) {
    return limitarTokens(
      variacao([
        `Os valores dependem do curso e da modalidade. Consulte a unidade SENAI Diadema para preços atualizados.`,
        `Os preços variam conforme o curso escolhido. Verifique os valores diretamente na unidade.`,
        `O valor pode mudar de acordo com o curso e o período. Consulte a unidade para informações atualizadas.`
      ])
    );
  }

  if (p.includes("bolsa") || p.includes("gratuito")) {
    return limitarTokens(
      variacao([
        `Alguns cursos podem ter bolsas ou vagas gratuitas dependendo de edital e unidade.`,
        `Pode haver bolsas ou gratuidade em alguns cursos, conforme edital e disponibilidade.`,
        `A oferta de bolsas depende da unidade e das regras do edital vigente.`
      ])
    );
  }

  if (p.includes("duracao") || p.includes("duração") || p.includes("tempo")) {
    return limitarTokens(
      variacao([
        `A duração depende do curso técnico escolhido. Cada curso possui carga horária específica.`,
        `Cada curso tem uma carga horária diferente. Consulte a unidade para saber o tempo total.`,
        `A duração varia conforme o curso e a modalidade.`
      ])
    );
  }

  if (p.includes("estagio") || p.includes("estágio")) {
    return limitarTokens(
      variacao([
        `Alguns cursos possuem apoio para estágio e conexão com empresas parceiras.`,
        `Dependendo do curso, pode haver apoio para estágio e encaminhamento para empresas.`,
        `Certos cursos do SENAI podem ter relação com empresas parceiras e oportunidades de estágio.`
      ])
    );
  }

  if (p.includes("certificado") || p.includes("diploma") || p.includes("certificacao") || p.includes("certificação")) {
    return limitarTokens(
      variacao([
        `Cursos técnicos do SENAI podem emitir certificação conforme a conclusão do curso.`,
        `Ao concluir o curso, o aluno pode receber certificação de acordo com as regras da formação.`,
        `A certificação é entregue conforme a conclusão e aprovação no curso.`
      ])
    );
  }

  if (p.includes("area") || p.includes("área") || p.includes("industria") || p.includes("indústria")) {
    return limitarTokens(
      variacao([
        `Áreas comuns do SENAI: Tecnologia, Mecânica, Automação, Elétrica, Logística e Indústria 4.0.`,
        `O SENAI trabalha com áreas ligadas à indústria, tecnologia, mecânica, elétrica, automação e logística.`,
        `As formações costumam atender setores industriais e tecnológicos.`
      ])
    );
  }

  if (p.includes("ola") || p.includes("oi") || p.includes("bom dia") || p.includes("boa tarde") || p.includes("boa noite")) {
    return limitarTokens(
      variacao([
        `Olá! Como posso ajudar sobre o SENAI hoje?`,
        `Oi! Pode me perguntar sobre matrícula, cursos, documentos, contatos ou horários.`,
        `Olá 👋 Me diga sua dúvida sobre o SENAI.`
      ])
    );
  }

  if (p.includes("obrigado") || p.includes("valeu") || p.includes("obg")) {
    return limitarTokens(
      variacao([
        `Disponha! Sempre que precisar, estou aqui para ajudar.`,
        `Por nada! Se quiser, posso responder mais dúvidas sobre o SENAI.`,
        `De nada! Estou à disposição.`
      ])
    );
  }

  if (p.includes("senac") || p.includes("enem") || p.includes("faculdade") || p.includes("sisu") || p.includes("outra escola")) {
    return `Desculpe, respondo apenas assuntos relacionados ao SENAI.`;
  }

  return limitarTokens(
    `Posso ajudar com matrícula, cursos, vagas, valores, bolsas, certificados, estágio, documentos, contatos e horários do SENAI Diadema.`
  );
}

function atualizarPainel() {
  document.getElementById("tempValor").textContent = TEMPERATURE.toFixed(1);
  document.getElementById("tokenValor").textContent = MAX_TOKENS;
  document.getElementById("statusTexto").textContent = `Temperatura: ${TEMPERATURE.toFixed(1)} | Tokens: ${MAX_TOKENS}`;
}

function responder() {
  const campo = document.getElementById("pergunta");
  const texto = campo.value.trim();

  if (!texto) return;

  adicionarMensagem(texto, "user");
  adicionarMensagem("Digitando...", "bot");

  setTimeout(() => {
    const chat = document.getElementById("chat");
    const ultima = chat.lastChild;
    if (ultima && ultima.textContent === "Digitando...") {
      ultima.remove();
    }

    const resposta = respostaBot(texto);
    adicionarMensagem(resposta, "bot");
    document.getElementById("tokensUsados").textContent = `Última resposta: ${contarTokens(resposta)} tokens`;
  }, 900);

  campo.value = "";
  campo.focus();
}

function enviarPergunta(texto) {
  document.getElementById("pergunta").value = texto;
  responder();
}

document.getElementById("chatForm").addEventListener("submit", function (e) {
  e.preventDefault();
  responder();
});

document.getElementById("temperatura").addEventListener("input", function () {
  TEMPERATURE = parseFloat(this.value);
  atualizarPainel();
});

document.getElementById("tokens").addEventListener("input", function () {
  MAX_TOKENS = parseInt(this.value);
  atualizarPainel();
});

document.getElementById("pergunta").addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    e.preventDefault();
    responder();
  }
});

atualizarPainel();