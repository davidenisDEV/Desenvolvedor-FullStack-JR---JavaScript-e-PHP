import { useState, useEffect, FormEvent } from 'react';
import { apiPhp } from '../services/api';

interface Medico { id: number; nome: string; CRM: string; UFCRM: string; }

export default function Medicos() {
  const [medicos, setMedicos] = useState<Medico[]>([]);
  const [nome, setNome] = useState('');
  const [crm, setCrm] = useState('');
  const [ufcrm, setUfcrm] = useState('');
  const [editandoId, setEditandoId] = useState<number | null>(null);

  const fetchMedicos = async () => {
    const response = await apiPhp.get('/medicos');
    setMedicos(response.data);
  };

  useEffect(() => { fetchMedicos(); }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      if (editandoId) {
        await apiPhp.put(`/medicos/${editandoId}`, { nome, CRM: crm, UFCRM: ufcrm });
        alert('Médico atualizado com sucesso');
      } else {
        await apiPhp.post('/medicos', { nome, CRM: crm, UFCRM: ufcrm });
        alert('Médico criado com sucesso');
      }
      setNome(''); setCrm(''); setUfcrm(''); setEditandoId(null);
      fetchMedicos();
    } catch (error) { alert('Erro ao processar requisição'); }
  };

  const handleEdit = (medico: Medico) => {
    setNome(medico.nome);
    setCrm(medico.CRM);
    setUfcrm(medico.UFCRM);
    setEditandoId(medico.id);
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Tem certeza que deseja excluir?')) {
      await apiPhp.delete(`/medicos/${id}`);
      fetchMedicos();
    }
  };

  return (
    <div style={{ padding: '20px', width: '100%' }}>
      <h2>{editandoId ? 'Editar Médico' : 'Cadastro de Médicos'}</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '10px', marginBottom: '30px' }}>
        <input type="text" placeholder="Nome" value={nome} onChange={(e) => setNome(e.target.value)} required />
        <input type="text" placeholder="CRM" value={crm} onChange={(e) => setCrm(e.target.value)} required />
        <input type="text" placeholder="UF" value={ufcrm} onChange={(e) => setUfcrm(e.target.value)} maxLength={2} required />
        <button type="submit">{editandoId ? 'Atualizar' : 'Cadastrar'}</button>
        {editandoId && <button type="button" onClick={() => { setNome(''); setCrm(''); setUfcrm(''); setEditandoId(null); }}>Cancelar</button>}
      </form>

      <h3>Lista de Médicos</h3>
      <table border={1} cellPadding={8} style={{ borderCollapse: 'collapse', width: '100%' }}>
        <thead>
          <tr><th>ID</th><th>Nome</th><th>CRM</th><th>UF</th><th>Ações</th></tr>
        </thead>
        <tbody>
          {medicos.map((medico) => (
            <tr key={medico.id}>
              <td>{medico.id}</td><td>{medico.nome}</td><td>{medico.CRM}</td><td>{medico.UFCRM}</td>
              <td>
                <button onClick={() => handleEdit(medico)} style={{ marginRight: '5px' }}>Editar</button>
                <button onClick={() => handleDelete(medico.id)}>Excluir</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}