let modal = document.getElementById("modal")

function abrir() {
  modal.showModal()
}

function fechar() {
  modal.close()
}

function dark()
{
  var element = document.body;
  element.classList.toggle("darkmode");
}


function mascara_telefone ()
{
//limitador
var tel = document.getElementById("telefone").value
console.log(tel)
tel=tel.slice(0,14) //(pode limitar a quantidade de char na entrada pelo java script)
console.log(tel)
document.getElementById("telefone").value=tel
tel=document.getElementById("telefone").value.slice(0,10)
console.log(tel)

//máscara
var tel_formatado = document.getElementById("telefone").value
if (tel_formatado[0]!="(")
{
if(tel_formatado[0]!=undefined)
{
document.getElementById("telefone").value="("+tel_formatado[0];
}
}

if (tel_formatado[3]!=")")
{
if(tel_formatado[3]!=undefined)
{
document.getElementById("telefone").value=tel_formatado.slice(0,3)+")"+tel_formatado[3]
}
}

if (tel_formatado[9]!="-")
{
if(tel_formatado[9]!=undefined)
{
document.getElementById("telefone").value=tel_formatado.slice(0,9)+"-"+tel_formatado[9]
}
}

localStorage.setItem('telefone', tel_formatado)
}



function moeda(z){
v = z.value;

v=v.replace(/\D/g,"") // permite digitar apenas numero
v=v.replace(/(\d{1})(\d{14})$/,"$1.$2") // coloca ponto antes dos ultimos digitos
v=v.replace(/(\d{1})(\d{11})$/,"$1.$2") // coloca ponto antes dos ultimos 11 digitos
v=v.replace(/(\d{1})(\d{8})$/,"$1.$2") // coloca ponto antes dos ultimos 8 digitos
v=v.replace(/(\d{1})(\d{5})$/,"$1.$2") // coloca ponto antes dos ultimos 5 digitos
v=v.replace(/(\d{1})(\d{1,2})$/,"$1,$2") // coloca virgula antes dos ultimos 2 digitos
z.value = v;
}


function mascara_cep()
{ var cep_formatado = document.getElementById("cep").value
if (cep_formatado[2]!=".")
{
if (cep_formatado[2]!=undefined)
{
document.getElementById("cep").value=cep_formatado.slice(0,2)+"."+cep_formatado[2];
}
}

if (cep_formatado[6]!="-")
{
if(cep_formatado[6]!=undefined)
{
document.getElementById("cep").value=cep_formatado.slice(0,6)+"-"+cep_formatado[6]
}
}

localStorage.setItem('cep', cep_formatado)

}

function mascara_cpf()
{
var cpf_formatado = document.getElementById("cpf").value
if (cpf_formatado[3]!='.')
{
if(cpf_formatado[3]!=undefined)
{
document.getElementById('cpf').value=cpf_formatado.slice(0,3)+'.'+cpf_formatado[3];
}
}

if (cpf_formatado[7]!=".")
{
if(cpf_formatado[7]!=undefined)
{
document.getElementById("cpf").value=cpf_formatado.slice(0,7)+"."+cpf_formatado[7]
}
}

if (cpf_formatado[11]!="-")
{
if(cpf_formatado[11]!=undefined)
{
document.getElementById("cpf").value=cpf_formatado.slice(0,11)+"-"+cpf_formatado[11]
}
}
localStorage.setItem('cepf', cpf_formatado)

}

function mascara_cnpj()
{
var cnpj_formatado = document.getElementById("cnpj").value
if (cnpj_formatado[2]!='.')
{
if(cnpj_formatado[2]!=undefined)
{
document.getElementById('cnpj').value=cnpj_formatado.slice(0,2)+'.'+cnpj_formatado[2];
}
}

if (cnpj_formatado[6]!=".")
{
if(cnpj_formatado[6]!=undefined)
{
document.getElementById("cnpj").value=cnpj_formatado.slice(0,6)+"."+cnpj_formatado[6]
}
}
if (cnpj_formatado[10]!="/")
{
if(cnpj_formatado[10]!=undefined)
{
document.getElementById("cnpj").value=cnpj_formatado.slice(0,10)+"/"+cnpj_formatado[10]
}
}
if (cnpj_formatado[15]!="-")
{
if(cnpj_formatado[15]!=undefined)
{
document.getElementById("cnpj").value=cnpj_formatado.slice(0,15)+"-"+cnpj_formatado[15]
}
}
localStorage.setItem('cnpj', cnpj_formatado)
}

function mascara_codigo()
{
var codigo_formatado = document.getElementById("codigo").value
if (codigo_formatado[2]!='_')
{
if(codigo_formatado[2]!=undefined)
{
document.getElementById('codigo').value=codigo_formatado.slice(0,2)+'_'+codigo_formatado[2];
}
}
if (codigo_formatado[5]!='/')
{
if(codigo_formatado[5]!=undefined)
{
document.getElementById("codigo").value=codigo_formatado.slice(0,5)+"/"+codigo_formatado[5]
}
}
if (codigo_formatado[6]!='/')
{
if(codigo_formatado[6]!=undefined)
{
document.getElementById("codigo").value=codigo_formatado.slice(0,6)+"/"+codigo_formatado[6]
}
}
if (codigo_formatado[10]!='-')
{
if(codigo_formatado[10]!=undefined)
{
document.getElementById("codigo").value=codigo_formatado.slice(0,10)+"-"+codigo_formatado[10]
}
}
if (codigo_formatado[14]!='.')
{
if(codigo_formatado[14]!=undefined)
{
document.getElementById("codigo").value=codigo_formatado.slice(0,14)+"."+codigo_formatado[14]
}
}
if (codigo_formatado[15]!='9')
{
if(codigo_formatado[15]!=undefined)
{
document.getElementById("codigo").value=codigo_formatado.slice(0,15)+"9"+codigo_formatado[15]
}
}
if (codigo_formatado[16]!='.')
{
if(codigo_formatado[16]!=undefined)

{
    document.getElementById("codigo").value=codigo_formatado.slice(0,16)+"."+codigo_formatado[16]
}
}
localStorage.setItem('codigo', codigo_formatado)
}


function botao()
{
alert("validou");
}    

function mascara_nome()
{
   let nome = document.getElementsByClassName("nome").value
   localStorage.setItem("nome", nome)
}


addEventListener("DOMContentLoaded" , ()=> { 
      document.getElementsByClassName("nome").innerHTML = "Nome: " + localStorage.getItem("nome")
      document.getElementsByClassName("idade").innerHTML = "Idade: " + localStorage.getItem("idade")
      document.getElementsByClassName("endereco").innerHTML = "Endereço: " + localStorage.getItem("endereco")
      document.getElementsByClassName("cep").innerHTML = "CEP: " + localStorage.getItem("cep")
      document.getElementsByClassName("cpf").innerHTML = "CPF: " + localStorage.getItem("cpf")  
      document.getElementsByClassName("tel").innerHTML = "Telefone: " + localStorage.getItem("tel")
      document.getElementsByClassName("cnpj").innerHTML = "CNPJ: " + localStorage.getItem("cnpj")
      document.getElementsByClassName("codigo").innerHTML = "Código: " + localStorage.getItem("codigo")
})

  let modal2 = document.getElementsByClassName("modal")
function Abrir() { modal.showModal() }
function fechar() { modal.close() } 
function mudarCor() { var element = document.body; element.classList.togg



le("dark-mode"); }