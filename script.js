// Máscara de telefone da seção CONTATO.
// A função recebe o valor digitado e deve devolver o valor já com a máscara.
function mascaraTelefone(valor) {
      
    valor = valor.replace(/\D/g, "").substring(0, 11);


    valor = valor.replace(/^(\d{2})(\d)/g, "($1) $2");
  
  
    valor = valor.replace(/(\d{5})(\d)/, "$1-$2");
  
    return valor;
  }
  
  // Exemplo de aplicação no campo do formulário
  const campoTelefone = document.getElementById("telefone");
  
  campoTelefone.addEventListener("input", (evento) => {
    evento.target.value = mascaraTelefone(evento.target.value);
  });





