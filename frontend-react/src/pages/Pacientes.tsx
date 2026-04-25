import { useState, useEffect, FormEvent } from 'react';
import { apiNode } from '../services/api';

interface Paciente {
  id: number;
  nome: string;
  dataNascimento: string;
  carteirinha: string;
  cpf: string;
}

export default function Pacientes() {
  const [pacientes, setPacientes] = useState<Paciente[]>([]);
  const [nome, setNome] = useState('');
  const [dataNascimento, setDataNascimento] = useState('');
  const [carteirinha, setCarteirinha] = useState('');
  const [cpf, setCpf] = useState('');
  const [editandoId, setEditandoId] = useState<number | null>(null);

  const fetchPacientes = async () => {
    try {
      const response = await apiNode.get('/pacientes');
      setPacientes(response.data);
    } catch (error) {
      console.error("Erro ao buscar pacientes", error);
    }
  };

  useEffect(() => {
    fetchPacientes();
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      if (editandoId) {
        await apiNode.put(`/pacientes/${editandoId}`, { nome, dataNascimento, carteirinha, cpf });
        alert('Paciente atualizado com sucesso');
      } else {
        await apiNode.post('/pacientes', { nome, dataNascimento, carteirinha, cpf });
        alert('Paciente criado com sucesso');
      }
      
      setNome('');
      setDataNascimento('');
      setCarteirinha('');
      setCpf('');
      setEditandoId(null);
      
      fetchPacientes();
    } catch (error: any) {
      const mensagemErro = error.response?.data?.erro || 'Erro ao processar requisição';
      alert(mensagemErro);
    }
  };

  const handleEdit = (paciente: Paciente) => {
    setNome(paciente.nome);
    const dataFormatada = paciente.dataNascimento ? paciente.dataNascimento.split('T')[0] : '';
    setDataNascimento(dataFormatada);
    setCarteirinha(paciente.carteirinha);
    setCpf(paciente.cpf);
    setEditandoId(paciente.id);
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Tem certeza que deseja excluir este paciente?')) {
      try {
        await apiNode.delete(`/pacientes/${id}`);
        fetchPacientes();
      } catch (error) {
        alert('Erro ao excluir paciente');
      }
    }
  };

  return (
    <div style={{ padding: '20px', width: '100%' }}>
      <h2>{editandoId ? 'Editar Paciente' : 'Cadastro de Pacientes'}</h2>
      
      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '10px', marginBottom: '30px' }}>
        <input type="text" placeholder="Nome" value={nome} onChange={(e) => setNome(e.target.value)} required />
        <input type="date" value={dataNascimento} onChange={(e) => setDataNascimento(e.target.value)} required />
        <input type="text" placeholder="Carteirinha" value={carteirinha} onChange={(e) => setCarteirinha(e.target.value)} required />
        <input type="text" placeholder="CPF" value={cpf} onChange={(e) => setCpf(e.target.value)} required />
        <button type="submit">{editandoId ? 'Atualizar' : 'Cadastrar'}</button>
        {editandoId && (
          <button type="button" onClick={() => { 
            setNome(''); setDataNascimento(''); setCarteirinha(''); setCpf(''); setEditandoId(null); 
          }}>
            Cancelar
          </button>
        )}
      </form>

      <h3>Lista de Pacientes</h3>
      <table border={1} cellPadding={8} style={{ borderCollapse: 'collapse', width: '100%' }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nome</th>
            <th>Data Nasc.</th>
            <th>Carteirinha</th>
            <th>CPF</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {pacientes.map((paciente) => (
            <tr key={paciente.id}>
              <td>{paciente.id}</td>
              <td>{paciente.nome}</td>
              <td>{paciente.dataNascimento ? paciente.dataNascimento.split('T')[0] : ''}</td>
              <td>{paciente.carteirinha}</td>
              <td>{paciente.cpf}</td>
              <td>
                <button onClick={() => handleEdit(paciente)} style={{ marginRight: '5px' }}>Editar</button>
                <button onClick={() => handleDelete(paciente.id)}>Excluir</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}