import dayjs from "dayjs"


import { scheduleNew } from "../../services/schedule-new.js"
import { scheduleDay} from "../schedules/load.js"

const form = document.querySelector("form")
const clientName = document.getElementById("client")
const selectedDate = document.getElementById("date")

// DATE atual para o input
const inputToday = dayjs(new Date()).format("YYYY-MM-DD")


// Carrega a data atual.
selectedDate.value = inputToday

// Define a data mínima como sendo a data atual.
selectedDate.min = inputToday

form.onsubmit = async (event) => {
    event.preventDefault()

    try {
        // Recuperando o nomedo cliente.
        const name = clientName.value.trim()
        console.log(name)

        if(!name){
            return alert("Informe o nome do cliente!")
        }

        // Recupera o horário selecionado.
        const hourSelected = document.querySelector(".hour-selected")
        

        // recuperando o horario selecionado
        if (!hourSelected) {
            return alert("Selecione a hora.")
        }

        // recuperar somente a hora
        const [hour] = hourSelected.innerText.split(":")
       
        // Insere a hora na data
        const when = dayjs(selectedDate.value).add(hour, "hour")
        
        // Gera um Id
        const id = new Date().getTime()

        // Faz o agendamento
       await scheduleNew({
            id,
            name,
            when,
        })

        // Recarrega os agendamentos.
        await scheduleDay()

        // limpa o input de nome do client

        clientName.value = ""
    } catch (error) {
        alert("Não foi possível realizar o agendamento.")
        console.log(error)
    }
}