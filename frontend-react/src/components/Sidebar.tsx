import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function Sidebar() {
  const { t, i18n } = useTranslation();

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  return (
    <div style={{ width: '250px', background: '#f4f4f4', padding: '20px', height: '100vh', display: 'flex', flexDirection: 'column' }}>
      <h2>{t('clinica_fullstack')}</h2>
      
      <ul style={{ listStyleType: 'none', padding: 0, marginTop: '30px', flexGrow: 1 }}>
        <li style={{ marginBottom: '15px' }}>
          <Link to="/medicos" style={{ textDecoration: 'none', color: '#333', fontSize: '18px' }}>👨‍⚕️ {t('medicos')}</Link>
        </li>
        <li>
          <Link to="/pacientes" style={{ textDecoration: 'none', color: '#333', fontSize: '18px' }}>🤒 {t('pacientes')}</Link>
        </li>
      </ul>

      {/* Botões de troca de idioma */}
      <div style={{ borderTop: '1px solid #ddd', paddingTop: '20px' }}>
        <button onClick={() => changeLanguage('pt')} style={{ marginRight: '5px' }}>PT</button>
        <button onClick={() => changeLanguage('en')}>EN</button>
      </div>
    </div>
  );
}