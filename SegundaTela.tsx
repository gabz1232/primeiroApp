/**
 * Segundatela.tsx
 * Esta é a nossa segunda tela didática.
 * Ela recebe dados da primeira tela usando props.
 */

// Importamos useState para controlar se a mensagem extra será exibida ou não.
import { useState } from "react";

//Importamos componentes visuais básicos do React Native

import{
    Button,
    StyleSheet,
    Text,
    View,
} from 'react-native';

// Aqui definimos o "formato" das props que esta tela espera receber.
// Props são dados passados de um componente pai para um componente filho.

type Segundatela = {
    // "nome" vem da tela inicial (App.tsx)
    nome: string;
    // "AoVoltar" é uma função que a segunda tela pode chamar para voltar.
    aoVoltar: () => void;
};

// Componente funcional de segunda tela.
// Repare que recebemos as props direto nos parâmetros da função.
function Segundatela({nome, aoVoltar}): SegundaTelaProps {
    //useState para controlar se a mensagem escondida deve aparecer.
    // Começa como false: inicialmente a mensagem não é recebida.
    const [mostrarMensagem, setMostrarMensagem] = useState<boolean>(false);

    //Esta função será chamada quando o usuário tocar no botão.
    const aoPressionarMostrarMensagem = () => {
        // Atualizamos o estado para true e o React re-renderiza a tela.
        setMostrarMensagem(true);
    };

}