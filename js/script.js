// ============================================
// FUNÇÃO DE RELÓGIO EM TEMPO REAL
// ============================================
function atualizarRelogio() {
  const agora = new Date();
  
  const dias = ['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado'];
  const meses = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
  
  const diaSemana = dias[agora.getDay()];
  const dia = agora.getDate().toString().padStart(2, '0');
  const mes = meses[agora.getMonth()];
  const ano = agora.getFullYear();
  
  const horas = agora.getHours().toString().padStart(2, '0');
  const minutos = agora.getMinutes().toString().padStart(2, '0');
  const segundos = agora.getSeconds().toString().padStart(2, '0');
  
  const dataHora = `${diaSemana}, ${dia} de ${mes} de ${ano} - ${horas}:${minutos}:${segundos}`;
  
  const elementoRelogio = document.getElementById('relogio');
  if (elementoRelogio) {
    elementoRelogio.textContent = dataHora;
  }
}

// Inicializa o relógio quando a página carrega
window.addEventListener('load', function() {
  atualizarRelogio();
  setInterval(atualizarRelogio, 1000); // Atualiza a cada segundo
});

// ============================================
// VALIDAÇÃO DE FORMULÁRIO DE CADASTRO
// ============================================
function validarFormularioCadastro() {
  let valido = true;
  
  // Validar nome do cliente
  const nomeCliente = document.getElementById('nome-cliente');
  if (nomeCliente && nomeCliente.value.trim().length < 3) {
    alert('Por favor, insira um nome válido com pelo menos 3 caracteres.');
    nomeCliente.focus();
    return false;
  }
  
  // Validar CPF (formato básico)
  const cpf = document.getElementById('cpf');
  if (cpf && cpf.value) {
    const cpfLimpo = cpf.value.replace(/\D/g, '');
    if (cpfLimpo.length !== 11) {
      alert('Por favor, insira um CPF válido com 11 dígitos.');
      cpf.focus();
      return false;
    }
  }
  
  // Validar email
  const email = document.getElementById('email-cliente');
  if (email && email.value) {
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regexEmail.test(email.value)) {
      alert('Por favor, insira um e-mail válido.');
      email.focus();
      return false;
    }
  }
  
  // Validar telefone
  const telefone = document.getElementById('telefone');
  if (telefone && telefone.value) {
    const telefoneLimpo = telefone.value.replace(/\D/g, '');
    if (telefoneLimpo.length < 10) {
      alert('Por favor, insira um telefone válido com DDD.');
      telefone.focus();
      return false;
    }
  }
  
  // Validar nome do pet
  const nomePet = document.getElementById('nome-pet');
  if (nomePet && nomePet.value.trim().length < 2) {
    alert('Por favor, insira o nome do seu pet.');
    nomePet.focus();
    return false;
  }
  
  // Validar serviço selecionado
  const servico = document.querySelector('input[name="servico"]:checked');
  if (!servico) {
    alert('Por favor, selecione um serviço.');
    return false;
  }
  
  // Validar método de agendamento
  const metodo = document.querySelector('input[name="metodo-agendamento"]:checked');
  if (!metodo) {
    alert('Por favor, selecione o método de agendamento.');
    return false;
  }
  
  // Validar data
  const dataAgendamento = document.getElementById('data-agendamento');
  if (dataAgendamento && dataAgendamento.value) {
    const dataSelecionada = new Date(dataAgendamento.value + 'T00:00:00');
    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);
    
    if (dataSelecionada < hoje) {
      alert('Por favor, selecione uma data futura para o agendamento.');
      dataAgendamento.focus();
      return false;
    }
  } else {
    alert('Por favor, selecione uma data para o agendamento.');
    dataAgendamento.focus();
    return false;
  }
  
  // Validar horário
  const horario = document.getElementById('horario-agendamento');
  if (horario && !horario.value) {
    alert('Por favor, selecione um horário para o agendamento.');
    horario.focus();
    return false;
  }
  
  return true;
}

// ============================================
// FUNÇÃO PARA PROCESSAR AGENDAMENTO
// ============================================
function processarAgendamento(event) {
  event.preventDefault();
  
  if (!validarFormularioCadastro()) {
    return false;
  }
  
  // Coletar dados do formulário
  const nomeCliente = document.getElementById('nome-cliente').value;
  const nomePet = document.getElementById('nome-pet').value;
  const servico = document.querySelector('input[name="servico"]:checked').value;
  const metodo = document.querySelector('input[name="metodo-agendamento"]:checked').value;
  const data = document.getElementById('data-agendamento').value;
  const horario = document.getElementById('horario-agendamento').value;
  
  // Converter data para formato brasileiro
  const dataObj = new Date(data + 'T00:00:00');
  const dataFormatada = dataObj.toLocaleDateString('pt-BR');
  
  // Nomes dos serviços
  const servicosNomes = {
    'banho': 'Banho Simples',
    'tosa': 'Tosa Padrão',
    'banho-tosa': 'Banho + Tosa'
  };
  
  const metodoNome = metodo === 'tele-busca' ? 'Tele-busca' : 'Entrega no local';
  
  // Criar mensagem de confirmação
  const mensagem = `
    ✅ Agendamento realizado com sucesso!
    
    Cliente: ${nomeCliente}
    Pet: ${nomePet}
    Serviço: ${servicosNomes[servico]}
    Método: ${metodoNome}
    Data: ${dataFormatada}
    Horário: ${horario}
    
    Em breve você receberá uma confirmação por e-mail.
  `;
  
  alert(mensagem);
  
  // Limpar formulário após confirmação
  document.getElementById('form-agendamento').reset();
  
  return false;
}

// ============================================
// MÁSCARAS DE ENTRADA
// ============================================
function mascaraCPF(input) {
  let valor = input.value.replace(/\D/g, '');
  
  if (valor.length <= 11) {
    valor = valor.replace(/(\d{3})(\d)/, '$1.$2');
    valor = valor.replace(/(\d{3})(\d)/, '$1.$2');
    valor = valor.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
  }
  
  input.value = valor;
}

function mascaraTelefone(input) {
  let valor = input.value.replace(/\D/g, '');
  
  if (valor.length <= 11) {
    if (valor.length <= 10) {
      valor = valor.replace(/(\d{2})(\d)/, '($1) $2');
      valor = valor.replace(/(\d{4})(\d)/, '$1-$2');
    } else {
      valor = valor.replace(/(\d{2})(\d)/, '($1) $2');
      valor = valor.replace(/(\d{5})(\d)/, '$1-$2');
    }
  }
  
  input.value = valor;
}

// ============================================
// CALCULAR VALOR TOTAL DO SERVIÇO
// ============================================
function calcularValorTotal() {
  const servico = document.querySelector('input[name="servico"]:checked');
  const metodo = document.querySelector('input[name="metodo-agendamento"]:checked');
  
  if (!servico || !metodo) {
    return;
  }
  
  const precos = {
    'banho': 45.00,
    'tosa': 80.00,
    'banho-tosa': 110.00
  };
  
  let valorTotal = precos[servico.value];
  
  if (metodo.value === 'tele-busca') {
    valorTotal += 25.00; // Taxa de tele-busca
  }
  
  const elementoTotal = document.getElementById('valor-total');
  if (elementoTotal) {
    elementoTotal.textContent = `Valor Total: R$ ${valorTotal.toFixed(2).replace('.', ',')}`;
  }
}

// ============================================
// CONFIGURAR DATA MÍNIMA PARA AGENDAMENTO
// ============================================
function configurarDataMinima() {
  const inputData = document.getElementById('data-agendamento');
  if (inputData) {
    const hoje = new Date();
    const amanha = new Date(hoje);
    amanha.setDate(amanha.getDate() + 1);
    
    const ano = amanha.getFullYear();
    const mes = String(amanha.getMonth() + 1).padStart(2, '0');
    const dia = String(amanha.getDate()).padStart(2, '0');
    
    inputData.min = `${ano}-${mes}-${dia}`;
  }
}

// ============================================
// ANIMAÇÃO DE ENTRADA DOS ELEMENTOS
// ============================================
function animarElementos() {
  const elementos = document.querySelectorAll('section, article');
  
  const observador = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '0';
        entry.target.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
          entry.target.style.transition = 'all 0.6s ease';
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, 100);
        
        observador.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  
  elementos.forEach(elemento => {
    observador.observe(elemento);
  });
}

// ============================================
// INICIALIZAÇÃO QUANDO O DOM ESTIVER PRONTO
// ============================================
document.addEventListener('DOMContentLoaded', function() {
  // Configurar data mínima
  configurarDataMinima();
  
  // Adicionar listeners para máscaras
  const inputCPF = document.getElementById('cpf');
  if (inputCPF) {
    inputCPF.addEventListener('input', function() {
      mascaraCPF(this);
    });
  }
  
  const inputTelefone = document.getElementById('telefone');
  if (inputTelefone) {
    inputTelefone.addEventListener('input', function() {
      mascaraTelefone(this);
    });
  }
  
  // Adicionar listeners para cálculo de valor
  const radiosServico = document.querySelectorAll('input[name="servico"]');
  radiosServico.forEach(radio => {
    radio.addEventListener('change', calcularValorTotal);
  });
  
  const radiosMetodo = document.querySelectorAll('input[name="metodo-agendamento"]');
  radiosMetodo.forEach(radio => {
    radio.addEventListener('change', calcularValorTotal);
  });
  
  // Configurar formulário de agendamento
  const formAgendamento = document.getElementById('form-agendamento');
  if (formAgendamento) {
    formAgendamento.addEventListener('submit', processarAgendamento);
  }
  
  // Animar elementos na entrada
  animarElementos();
  
  // Mensagem de boas-vindas
  console.log('🐾 Pet Feliz - Sistema carregado com sucesso!');
});

// ============================================
// FUNÇÃO PARA VALIDAÇÃO EM TEMPO REAL
// ============================================
function validarCampoEmTempoReal(input, tipo) {
  const valor = input.value.trim();
  let mensagem = '';
  let valido = true;
  
  switch(tipo) {
    case 'nome':
      if (valor.length < 3) {
        mensagem = 'Nome deve ter pelo menos 3 caracteres';
        valido = false;
      }
      break;
      
    case 'email':
      const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!regexEmail.test(valor)) {
        mensagem = 'E-mail inválido';
        valido = false;
      }
      break;
      
    case 'telefone':
      const telefoneLimpo = valor.replace(/\D/g, '');
      if (telefoneLimpo.length < 10) {
        mensagem = 'Telefone deve ter pelo menos 10 dígitos';
        valido = false;
      }
      break;
  }
  
  // Atualizar borda do input
  if (valido) {
    input.style.borderColor = '#28a745';
  } else {
    input.style.borderColor = '#dc3545';
  }
  
  return valido;
}

// ============================================
// FUNÇÃO DE SMOOTH SCROLL PARA NAVEGAÇÃO
// ============================================
function smoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

// Inicializar smooth scroll
window.addEventListener('load', smoothScroll);