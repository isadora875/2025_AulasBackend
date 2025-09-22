let diaSemana = 'sexta';

switch (diaSemana) {
    case 'segunda': //if (diaSemana == 'segunda')
        console.log('Hoje tem SENAI');
        break;
        case 'terça':  //else if (diaSemana == 'terça')
        console.log('Hoje tem SENAI');
        break;
        case 'quarta' : // else if (diaSemana == 'quarta' || diaSemana == 'quinta')
        case 'quinta' :
        case 'sexta' :
        console.log('Hoje tem aula do SESI');
        break;
        default:
            console.log('Hoje não tem aula');
} 