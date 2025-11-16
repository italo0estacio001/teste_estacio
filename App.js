import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
  Modal,
  ScrollView,
  Image,
  Linking,
  Alert,
  DrawerLayoutAndroid,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as XLSX from 'xlsx';
import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';

const STORAGE_KEY = '@studio_ronron_tasks';

const TIPOS_PEDIDO = [
  'Cartões de visita',
  'Banners',
  'Panfletos',
  'Adesivos',
];

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [currentScreen, setCurrentScreen] = useState('home'); // 'home' ou 'relatorio'
  
  // Campos do formulário
  const [dataSolicitacao, setDataSolicitacao] = useState('');
  const [tipoPedido, setTipoPedido] = useState('');
  const [nomeCliente, setNomeCliente] = useState('');
  const [ajustePedido, setAjustePedido] = useState('');
  const [telefoneCliente, setTelefoneCliente] = useState('');

  const drawerRef = React.useRef(null);

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      const savedTasks = await AsyncStorage.getItem(STORAGE_KEY);
      if (savedTasks) {
        setTasks(JSON.parse(savedTasks));
      }
    } catch (error) {
      console.error('Erro ao carregar tarefas:', error);
    }
  };

  const saveTasks = async (newTasks) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newTasks));
      setTasks(newTasks);
    } catch (error) {
      console.error('Erro ao salvar tarefas:', error);
    }
  };

  const openModal = (task = null) => {
    if (task) {
      setEditingTask(task);
      setDataSolicitacao(task.dataSolicitacao);
      setTipoPedido(task.tipoPedido);
      setNomeCliente(task.nomeCliente);
      setAjustePedido(task.ajustePedido);
      setTelefoneCliente(task.telefoneCliente);
    } else {
      setEditingTask(null);
      clearForm();
    }
    setModalVisible(true);
  };

  const clearForm = () => {
    setDataSolicitacao('');
    setTipoPedido('');
    setNomeCliente('');
    setAjustePedido('');
    setTelefoneCliente('');
  };

  const saveTask = () => {
    if (!dataSolicitacao || !tipoPedido || !nomeCliente) {
      Alert.alert('Atenção', 'Preencha os campos obrigatórios: Data, Tipo de Pedido e Nome do Cliente');
      return;
    }

    const newTask = {
      id: editingTask ? editingTask.id : Date.now().toString(),
      dataSolicitacao,