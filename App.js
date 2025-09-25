import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Alert, FlatList, ActivityIndicator } from 'react-native';

// A API está rodando localmente na porta 3001
const API_URL = 'http://127.0.0.1:3001';

// Componente para a tela de Cadastro de Clientes
const ClientesScreen = () => {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');

  const handleCadastro = async () => {
    if (!nome || !email || !telefone) {
      Alert.alert('Erro', 'Por favor, preencha todos os campos.');
      return;
    }

    try {
      const response = await fetch(`${API_URL}/clientes`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nome,
          email,
          telefone,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        Alert.alert('Sucesso', 'Cliente cadastrado com sucesso!');
        setNome('');
        setEmail('');
        setTelefone('');
      } else {
        Alert.alert('Erro', `Falha ao cadastrar cliente: ${data.message}`);
      }
    } catch (error) {
      console.error('Erro na requisição:', error);
      Alert.alert('Erro', 'Não foi possível conectar ao servidor. Verifique o seu endereço IP.');
    }
  };

  return (
    <View style={styles.formContainer}>
      <Text style={styles.title}>Cadastro de Clientes</Text>
      <TextInput
        style={styles.input}
        placeholder="Nome"
        value={nome}
        onChangeText={setNome}
      />
      <TextInput
        style={styles.input}
        placeholder="E-mail"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <TextInput
        style={styles.input}
        placeholder="Telefone"
        value={telefone}
        onChangeText={setTelefone}
        keyboardType="phone-pad"
      />
      <TouchableOpacity style={styles.button} onPress={handleCadastro}>
        <Text style={styles.buttonText}>Cadastrar Cliente</Text>
      </TouchableOpacity>
    </View>
  );
};

// Componente para a tela de Cadastro de Pedidos
const PedidosScreen = () => {
  const [idCliente, setIdCliente] = useState('');
  const [valorTotal, setValorTotal] = useState('');
  const [descricao, setDescricao] = useState('');

  const handleCadastro = async () => {
    if (!idCliente || !valorTotal || !descricao) {
      Alert.alert('Erro', 'Por favor, preencha todos os campos.');
      return;
    }

    try {
      const response = await fetch(`${API_URL}/pedidos`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          id_cliente: parseInt(idCliente),
          valor_total: parseFloat(valorTotal),
          descricao,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        Alert.alert('Sucesso', 'Pedido cadastrado com sucesso!');
        setIdCliente('');
        setValorTotal('');
        setDescricao('');
      } else {
        Alert.alert('Erro', `Falha ao cadastrar pedido: ${data.message}`);
      }
    } catch (error) {
      console.error('Erro na requisição:', error);
      Alert.alert('Erro', 'Não foi possível conectar ao servidor. Verifique o seu endereço IP.');
    }
  };

  return (
    <View style={styles.formContainer}>
      <Text style={styles.title}>Cadastro de Pedidos</Text>
      <TextInput
        style={styles.input}
        placeholder="ID do Cliente"
        value={idCliente}
        onChangeText={setIdCliente}
        keyboardType="numeric"
      />
      <TextInput
        style={styles.input}
        placeholder="Valor Total"
        value={valorTotal}
        onChangeText={setValorTotal}
        keyboardType="numeric"
      />
      <TextInput
        style={styles.input}
        placeholder="Descrição do Pedido"
        value={descricao}
        onChangeText={setDescricao}
      />
      <TouchableOpacity style={styles.button} onPress={handleCadastro}>
        <Text style={styles.buttonText}>Cadastrar Pedido</Text>
      </TouchableOpacity>
    </View>
  );
};

// Componente para a tela de Consulta de Pedidos com Detalhes
const PedidosDetalhesScreen = () => {
  const [pedidos, setPedidos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPedidos = async () => {
      try {
        const response = await fetch(`${API_URL}/pedidos/detalhes`);
        const data = await response.json();
        setPedidos(data);
      } catch (error) {
        console.error('Erro ao buscar pedidos:', error);
        Alert.alert('Erro', 'Não foi possível carregar os pedidos. Verifique a conexão com o servidor.');
      } finally {
        setLoading(false);
      }
    };

    fetchPedidos();
  }, []);

  const renderItem = ({ item }) => (
    <View style={styles.itemContainer}>
      <Text style={styles.itemTitle}>Pedido #{item.id_pedido}</Text>
      <Text>Cliente: {item.nome_cliente}</Text>
      <Text>Email: {item.email_cliente}</Text>
      <Text>Data: {new Date(item.data_pedido).toLocaleDateString()}</Text>
      <Text>Valor: R$ {parseFloat(item.valor_total).toFixed(2)}</Text>
      <Text>Descrição: {item.descricao}</Text>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#0000ff" />
        <Text>Carregando pedidos...</Text>
      </View>
    );
  }

  return (
    <View style={styles.listContainer}>
      <Text style={styles.title}>Pedidos com Detalhes</Text>
      {pedidos.length > 0 ? (
        <FlatList
          data={pedidos}
          renderItem={renderItem}
          keyExtractor={(item) => item.id_pedido.toString()}
        />
      ) : (
        <Text>Nenhum pedido encontrado.</Text>
      )}
    </View>
  );
};

// Componente para a tela de Resumo de Clientes
const ClientesResumoScreen = () => {
  const [resumo, setResumo] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResumo = async () => {
      try {
        const response = await fetch(`${API_URL}/clientes/resumo`);
        const data = await response.json();
        setResumo(data);
      } catch (error) {
        console.error('Erro ao buscar resumo:', error);
        Alert.alert('Erro', 'Não foi possível carregar o resumo. Verifique a conexão com o servidor.');
      } finally {
        setLoading(false);
      }
    };

    fetchResumo();
  }, []);

  const renderItem = ({ item }) => (
    <View style={styles.itemContainer}>
      <Text style={styles.itemTitle}>Cliente: {item.nome}</Text>
      <Text>Total Gasto: R$ {parseFloat(item.total_gasto).toFixed(2)}</Text>
      <Text>Pedidos: {item.numero_pedidos}</Text>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#0000ff" />
        <Text>Carregando resumo...</Text>
      </View>
    );
  }

  return (
    <View style={styles.listContainer}>
      <Text style={styles.title}>Resumo de Clientes</Text>
      {resumo.length > 0 ? (
        <FlatList
          data={resumo}
          renderItem={renderItem}
          keyExtractor={(item) => item.id_cliente.toString()}
        />
      ) : (
        <Text>Nenhum cliente com pedidos encontrado.</Text>
      )}
    </View>
  );
};

export default function App() {
  const [view, setView] = useState('clientes');

  const renderScreen = () => {
    switch (view) {
      case 'clientes':
        return <ClientesScreen />;
      case 'pedidos':
        return <PedidosScreen />;
      case 'pedidos-detalhes':
        return <PedidosDetalhesScreen />;
      case 'clientes-resumo':
        return <ClientesResumoScreen />;
      default:
        return <ClientesScreen />;
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.navBar}>
        <TouchableOpacity onPress={() => setView('clientes')} style={styles.navButton}>
          <Text style={styles.navText}>Clientes</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setView('pedidos')} style={styles.navButton}>
          <Text style={styles.navText}>Pedidos</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setView('pedidos-detalhes')} style={styles.navButton}>
          <Text style={styles.navText}>Pedidos</Text>
          <Text style={styles.navText}>Detalhes</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setView('clientes-resumo')} style={styles.navButton}>
          <Text style={styles.navText}>Clientes</Text>
          <Text style={styles.navText}>Resumo</Text>
        </TouchableOpacity>
      </View>
      {renderScreen()}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  navBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 15,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  navButton: {
    paddingHorizontal: 10,
    paddingVertical: 10,
    backgroundColor: '#007BFF',
    borderRadius: 8,
    alignItems: 'center',
  },
  navText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 12,
  },
  formContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  listContainer: {
    flex: 1,
    paddingTop: 20,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
    textAlign: 'center',
  },
  input: {
    width: '100%',
    height: 50,
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  button: {
    width: '100%',
    height: 50,
    backgroundColor: '#007BFF',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  itemContainer: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  itemTitle: {
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 5,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
