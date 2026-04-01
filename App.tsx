/**
 * App.tsx - arquivo principal em React Native co Typesript.
 *
 * TSX significa TypeScript + JSX: escrevemos marcação com HTML dentro
 * do JavaScript/TypeScript. O JSX é transformadas de funções que
 * criam elementos de interfaces (componentes)
 *
 * @format
 */
 
// Importamos o hook useState do React.  Hooks sao funções que conectam.
// componentes funcionais a recursos do React (como estado).
 
import { useState } from "react";
 
//importamos componentes prontos do pacote react-native
// cada um representa um tipo de elementos na tela (caixa, texto, entradas, etc..)
 
import {
  Button,
  StatusBar, // Barra de status do sistema (hora, bateria); podendo ajustar o estilo
  StyleSheet, // API para criar estilo de forma otimizada e tipada
  Text,
  TextInput, // Campo onde usuario digita
  TouchableOpacity, // Area tocavel com feedback visual (opacidade ao tocar)
  View // Container generico - equivale <div> na web, agrupa o layout
} from 'react-native';
 
// Importamos a segunda tela criada em arquivo separado
import SegundaTela from './SegundaTela';

/**
 * Componente funcional App: é uma função que retorna o que deve aparecer na tela.
 * Em React Native, a árvore de componeres começa normalmente nesse arquivo
 */
 
function App() {
  // useState cria um estado - um valor que pode mudar com o tempo.
  // Quando mudamos o estado com setNome, o react redesenha (re-renderiza) a tela.
  // useState ('') começa com string vazia: ainda não há nome digitado.
  const [nome, setNome] = useState<string>('');
 
  // Função chamada sempre que o usuário altera o texto no TextInput.
  // o parámetro "texto" é conteudo atual do campo após a digitação.

  // Estado que representa qual tela está ativa.
  // "home" = primeira tela (este conteúdo).
  // "segunda" = componente SegundaTela

const [telaAtual, setTelaAtual] = useState<'home' | 'segunda'>('home');
 
  const aoDigitarNome = (texto: string) => {
    // Atualiza o estado; a interface mostrara "Olá,..." com novo valor.
    setNome(texto);
  };
  // Função do botão extra: zera o nome e o campo volta a ser vazio (string vazia)
  const limparNome = () => {
    setNome('');
  };
 // Função que 'navega' para a segunda tela.
 // Aqui, navegar significa apenas mudar o valor do estado telaAtual
  const irParaSegundaTela = () => {
    setTelaAtual('home');
  };

  // Função que volta para a tela inicial
  const voltarParaHome = () => {
    setTelaAtual ('home');
  }

  // Navegação sem biblioteca.
  // Se telaAtual for "segunda", renderizamos o componente segundaTela.
  //Note a passagem de props:
  // - nome{nome} envia o nome digitado.
  // aoVoltar={voltarParaHome} envie a função de voltar. 

  if (telaAtual === 'segunda') {
    return <SegundaTela nome={nome} aoVoltar={voltarParaHome} />;
  }

  // return com JSX/TSX:Descrever a hierarquia visual da tala.
  return (
    // View é o container principal: ocupa a tela centraliza o conteudo (via estilos)
    <View style={styles.container}>
      {/* {StatusBar com conteudo escuro combina com o fundo claro } */}
      <StatusBar barStyle="dark-content" />
      {/* {Titulo em Destaque}*/}
      <Text style={styles.titulo}> Meu Primeiro App</Text>
 
      {/* {texto explicativo para iniciantes} */}
      <Text style={styles.texto}>Digite seu nome abaixo</Text>
 
      {/* {TextInput é um campo de entrada. "value" liga o input ao estado
       (componente controlado). Sempre que o nome muda, o campo mostra esse valor
       onChangeText dispara cada tecla: passamos o texto setNome via aoDigitarNome} */ }
      <TextInput
        style={styles.input}
        value={nome}
        onChangeText={aoDigitarNome}
        placeholder="Seu Nome"
        placeholderTextColor={"#8888"}
        // Teclado com primeira letra maiuscula (mais natural para nomes)
        autoCapitalize="words"
 
      />
      {/* {
      Button: Componente de Botão nativo. Ao pressionar, abrimos um Alert
      para mostrar que o toque funcionou (opcional nofluxo - a saudação na tela
      já atualiza ao digitar)} */}
      <View style={styles.espacoBotao}>
       <Button title="Ir para proxima tela"
       color="#2563eb" onPress={irParaSegundaTela} />
      </View>
      <Text style={styles.saudacao}>Olá, {nome}</Text>
      <TouchableOpacity
        style={styles.botaoLimpar}
        onPress={limparNome}
        activeOpacity={0.7}
      >
        <Text style={styles.botaoLimparTexto}>Limpar Nome</Text>
      </TouchableOpacity>
    </View>
  )
}
 
const styles = StyleSheet.create({
  //container:preenche a tela (flex: 1) e centraliza os filhos no eixo cruzado principal
  container: {
    flex: 1,// Ocupa todo espaço disponivel no pai (a tela)
    justifyContent: 'center',//centraliza o eixo x
    alignItems: 'center',// centraliza o eixo y
    paddingHorizontal: 24,// espaço nas laterais para nao colar nas bordas
    backgroundColor: '#f5f5f5'// fundo claro
  },
  titulo: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 16,
    textAlign: 'center',
  },
  texto: {
    fontSize: 16,
    color: '#333333',
    marginBottom: 16,
    textAlign: 'center',
  },
  input: {
    width: '100%',
    maxWidth: 320,
    borderWidth: 1,
    borderColor: '#cccccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    color: '#1a1a1a',//texto digitando escuro
    backgroundColor: '#ffffffff',
    marginBottom: 16,
  },
  espacoBotao: {
    marginBottom: 20,
    width: '100%',
    maxWidth: 320,
  },
  saudacao: {
fontSize: 20,
fontWeight: '600',
color: '#111827',
marginBottom: 24,
textAlign:'center',
  },
  botaoLimpar: {
    backgroundColor: '#e5e7eb',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#d1d5db',
  },
  botaoLimparTexto: {
    color: '#374151',
    fontSize: 16,
    fontWeight: '500',
  },
})
export default App;