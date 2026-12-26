import { scheduleFetchByDay } from "../../services/schedule-fetch-by-day.js"
import { hoursLoad } from "../form/hours-load.js"



// Seleciona o input de data.
const selectedDate = document.getElementById("date")
export async function scheduleDay(){
    // Renderiza as horas disponiveis


    const date = selectedDate.value

    // Busca na API os agendamentos
    const dailySchedules = await scheduleFetchByDay({ date })
    console.log(dailySchedules)


    hoursLoad({ date })




    // Busca na API os agendamentos para carregar do lado direto da tela.

    // os horários disponiveis (horário futuro + não agendado)
}