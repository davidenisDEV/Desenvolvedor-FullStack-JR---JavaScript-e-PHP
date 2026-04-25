import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  pt: {
    translation: {
      "clinica_fullstack": "Clínica Fullstack",
      "medicos": "Médicos",
      "pacientes": "Pacientes",
      "cadastro_medicos": "Cadastro de Médicos",
      "editar_medico": "Editar Médico",
      "nome": "Nome",
      "cadastrar": "Cadastrar",
      "atualizar": "Atualizar",
      "cancelar": "Cancelar",
      "acoes": "Ações",
      "editar": "Editar",
      "excluir": "Excluir"
    }
  },
  en: {
    translation: {
      "clinica_fullstack": "Fullstack Clinic",
      "medicos": "Doctors",
      "pacientes": "Patients",
      "cadastro_medicos": "Doctor Registration",
      "editar_medico": "Edit Doctor",
      "nome": "Name",
      "cadastrar": "Register",
      "atualizar": "Update",
      "cancelar": "Cancel",
      "acoes": "Actions",
      "editar": "Edit",
      "excluir": "Delete"
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "pt", 
    fallbackLng: "pt",
    interpolation: {
      escapeValue: false 
    }
  });

export default i18n;