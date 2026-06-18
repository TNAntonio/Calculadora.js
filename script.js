function inserir(data){
     let display = document.getElementById('display')
    if(display.value.includes('ERRO')){
            display.value = data
        } else {
            display.value += data
        }
}

function limpar(){
    document.getElementById('display').value = ''
}

function remover(){
    let display = document.getElementById('display')
    display.value = display.value.slice(0, -1)
}

function resultado(){
     let display = document.getElementById('display')
     try {
        display.value = eval(display.value)
     } catch {
        display.value = 'ERRO'
     }
}



    