import { hoursLoad } from "../form/hours-load.js"

// Seleciona o input de data.
const selectedDate = document.getElementById("date")
export function scheduleDay(){
    // Renderiza as horas disponiveis


    const date = selectedDate.value


    hoursLoad({ date })




    // Busca na API os agendamentos para carregar do lado direto da tela.

    // os horários disponiveis (horário futuro + não agendado)
}