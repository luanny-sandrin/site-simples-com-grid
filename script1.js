addEventListener("DOMContentLoaded" , ()=> {
    document.getElementsByClassName("nome").innerHTML = "Nome: " + localStorage.getItem("nome")
    document.getElementsByClassName("endereco").innerHTML = "Endereço: " + localStorage.getItem("endereco")
     document.getElementsByClassName("cep").innerHTML = "CEP: " + localStorage.getItem("cep") 
     document.getElementsByClassName("cpf").innerHTML = "CPF: " + localStorage.getItem("cpf") } )
     document.getElementsByClassName("tel").innerHTML = "Telefone: " + localStorage.getItem("tel")
     document.getElementsByClassName("cnpj").innerHTML = "CNPJ: " + localStorage.getItem("cnpj")
     document.getElementsByClassName("codigo").innerHTML = "Código: " + localStorage.getItem("codigo")
     
        let modal = document.getElementById("modal")
         function Abrir() { modal.showModal() }
          function fechar() { modal.close() }