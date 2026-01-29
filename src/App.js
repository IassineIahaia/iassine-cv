import React, { useState } from "react";
import { Plus, Trash2, Download, Eye, Save } from "lucide-react";

export default function CVEditor() {
  const [cvData, setCvData] = useState({
    nome: "Iassine Iahaia",
    titulo: "Engenheiro Informático",
    contato: "Nampula | +258 842800063 | iassineiahaiait@gmail.com",
    sumario:
      "Engenheiro Informático formado pela Unirovuma, com 3+ anos de experiência em desenvolvimento de software, redes, sistemas de CCTV e cloud. Responsável pela criação de 25+ sistemas web, APIs e plataformas de gestão, além de manutenção de infraestruturas de rede e soluções eletrónicas. Experiência adicional como eletricista e técnico de automação, integrando tecnologia, infraestrutura e sistemas inteligentes. Profissional proativo, analítico e orientado a resultados, com foco em segurança, desempenho e escalabilidade, destacando-se pela comunicação, liderança técnica e resolução de problemas complexos.",

    experiencias: [
      {
        cargo: "Desenvolvedor Full Stack",
        data: "2022 - Presente",
        empresa: "Growskills",
        descricao: [
          "Desenvolvimento e manutenção de 15+ aplicações web com React, Node.js e MongoDB, atendendo 5.000+ utilizadores",
          "Criação de 20+ APIs RESTful e integração com serviços externos",
          "Otimização de performance e segurança (redução de carregamento em 45% e vulnerabilidades em 80%)",
          "Colaboração com equipas de 8+ profissionais, entregando 95% dos projetos no prazo",
          "Documentação técnica de 12+ sistemas e suporte a 200+ utilizadores mensais",
        ],
      },

      {
        cargo: "Desenvolvedor Web | WordPress & PHP",
        data: "2022 - 2025",
        empresa: "Quero Ter Site",
        descricao: [
          "Criação de 30+ websites em PHP, HTML, CSS e JavaScript, incluindo 18 sites WordPress com 8 temas sob medida",
          "Implementação de layouts responsivos, otimização de desempenho (PageSpeed 85+) e SEO básico (aumento de tráfego em 60%)",
          "Uso de ACF para áreas administrativas personalizadas em 12 projetos",
          "Suporte e manutenção de 40+ websites com SLA de 24h",
          "Levantamento de requisitos com 25+ clientes, atingindo 92% de satisfação",
        ],
      },

      {
        cargo: "Eletricista Estagiário – Manutenção de Redes Elétricas",
        data: "2022",
        empresa: "EDM – Electricidade de Moçambique",
        descricao: [
          "Apoio na manutenção preventiva e corretiva de redes elétricas de média e baixa tensão",
          "Inspeção de linhas, postes, transformadores e equipamentos de distribuição",
          "Substituição de cabos e componentes danificados, e suporte em manobras de ligação/desligamento",
          "Cumprimento de normas de segurança elétrica e uso de EPI",
          "Trabalho em equipa com técnicos séniores e registo de intervenções técnicas",
        ],
      },
    ],

    formacao: [
      {
        curso: "Licenciatura em Engenharia Informática",
        data: "2019 - 2022",
        instituicao: "Unirovuma – Nampula",
      },
      {
        curso: "Eletricidade Industrial – CV4 (Curso Noturno)",
        data: "2019 - 2022",
        instituicao: "Instituto Industrial e Comercial de Nampula",
      },
      {
        curso: "12ª Classe – Ensino Secundário",
        data: "2017",
        instituicao: "Escola Secundária do Noroeste 1 – Maputo Cidade",
      },
    ],

    certificacoes: [
      {
        curso: "Licenciatura em Engenharia Informática",
        data: "2022",
        instituicao: "Unirovuma",
      },
      {
        curso: "Declaração de Conclusão – Eletricidade Industrial (CV4)",
        data: "2022",
        instituicao: "Instituto Industrial e Comercial de Nampula",
      },
    ],

    competencias: {
      "Desenvolvimento Web e Software": [
        "PHP, JavaScript (ES6+), HTML5, CSS3",
        "WordPress (temas, plugins, ACF)",
        "React, Node.js, MongoDB - Stack MERN",
        "APIs REST e integração de serviços",
        "Otimização web (PageSpeed, caching, lazy loading)",
        "Debugging, testes unitários e Git",
      ],
      "Redes e Infraestrutura": [
        "Instalação e manutenção de redes LAN",
        "Configuração básica de routers e switches",
        "Cabeamento estruturado e diagnóstico de falhas",
        "Noções de redes média/baixa tensão",
      ],
      "Eletricidade e Manutenção": [
        "Instalações elétricas até 380V",
        "Manutenção preventiva e corretiva",
        "Leitura de esquemas elétricos e diagnóstico com instrumentos",
        "Cumprimento de normas de segurança elétrica (NR-10 equivalente)",
      ],
      "Cloud e Sistemas": [
        "Computação em nuvem (AWS, GCP, Digital Ocean)",
        "Hospedagem e gestão de websites (cPanel, Plesk, Linux)",
        "Deploy de aplicações web com CI/CD básico",
        "Backups automatizados e gestão de servidores Linux",
      ],
      "Competências Técnicas Adicionais": [
        "Microsoft Office avançado",
        "Documentação técnica e relatórios",
        "Análise de dados e dashboards",
        "Gestão de projetos e metodologias ágeis",
      ],
      Línguas: [
        "Português (Nativo - Fluente)",
        "Inglês (Intermédio - Leitura técnica avançada)",
        "Macua (Nativo - Fluente)",
      ],
    },
  });

  const [activeTab, setActiveTab] = useState("info");
  const [previewMode, setPreviewMode] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false); // ADICIONADO AQUI

  // Funções de atualização
  const updateField = (field, value) => {
    setCvData((prev) => ({ ...prev, [field]: value }));
  };

  const addExperiencia = () => {
    setCvData((prev) => ({
      ...prev,
      experiencias: [
        ...prev.experiencias,
        {
          cargo: "",
          data: "",
          empresa: "",
          descricao: [""],
        },
      ],
    }));
  };

  const updateExperiencia = (index, field, value) => {
    setCvData((prev) => {
      const newExp = [...prev.experiencias];
      newExp[index] = { ...newExp[index], [field]: value };
      return { ...prev, experiencias: newExp };
    });
  };

  const addDescricao = (expIndex) => {
    setCvData((prev) => {
      const newExp = [...prev.experiencias];
      newExp[expIndex].descricao.push("");
      return { ...prev, experiencias: newExp };
    });
  };

  const updateDescricao = (expIndex, descIndex, value) => {
    setCvData((prev) => {
      const newExp = [...prev.experiencias];
      newExp[expIndex].descricao[descIndex] = value;
      return { ...prev, experiencias: newExp };
    });
  };

  const removeExperiencia = (index) => {
    setCvData((prev) => ({
      ...prev,
      experiencias: prev.experiencias.filter((_, i) => i !== index),
    }));
  };

  const addFormacao = () => {
    setCvData((prev) => ({
      ...prev,
      formacao: [...prev.formacao, { curso: "", data: "", instituicao: "" }],
    }));
  };

  const updateFormacao = (index, field, value) => {
    setCvData((prev) => {
      const newForm = [...prev.formacao];
      newForm[index] = { ...newForm[index], [field]: value };
      return { ...prev, formacao: newForm };
    });
  };

  const removeFormacao = (index) => {
    setCvData((prev) => ({
      ...prev,
      formacao: prev.formacao.filter((_, i) => i !== index),
    }));
  };

  const addCertificacao = () => {
    setCvData((prev) => ({
      ...prev,
      certificacoes: [
        ...prev.certificacoes,
        { curso: "", data: "", instituicao: "" },
      ],
    }));
  };

  const updateCertificacao = (index, field, value) => {
    setCvData((prev) => {
      const newCert = [...prev.certificacoes];
      newCert[index] = { ...newCert[index], [field]: value };
      return { ...prev, certificacoes: newCert };
    });
  };

  const removeCertificacao = (index) => {
    setCvData((prev) => ({
      ...prev,
      certificacoes: prev.certificacoes.filter((_, i) => i !== index),
    }));
  };

  const addCompetenciaCategoria = () => {
    const nomeCategoria = prompt("Nome da categoria:");
    if (nomeCategoria) {
      setCvData((prev) => ({
        ...prev,
        competencias: { ...prev.competencias, [nomeCategoria]: [] },
      }));
    }
  };

  const addCompetencia = (categoria) => {
    setCvData((prev) => ({
      ...prev,
      competencias: {
        ...prev.competencias,
        [categoria]: [...prev.competencias[categoria], ""],
      },
    }));
  };

  const updateCompetencia = (categoria, index, value) => {
    setCvData((prev) => {
      const newComp = [...prev.competencias[categoria]];
      newComp[index] = value;
      return {
        ...prev,
        competencias: { ...prev.competencias, [categoria]: newComp },
      };
    });
  };

  const removeCompetencia = (categoria, index) => {
    setCvData((prev) => ({
      ...prev,
      competencias: {
        ...prev.competencias,
        [categoria]: prev.competencias[categoria].filter((_, i) => i !== index),
      },
    }));
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const response = await fetch("http://localhost:3001/api/cv/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(cvData),
      });
      const data = await response.json();
      alert(data.message || "CV salvo com sucesso!");
    } catch (error) {
      alert("Erro ao salvar CV: " + error.message);
    }
    setIsSaving(false);
  };

  const handleGeneratePDF = async () => {
    setIsGenerating(true);
    try {
      console.log("Iniciando geração de PDF...");
      const response = await fetch(
        "http://localhost:3001/api/cv/generate-pdf",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(cvData),
        },
      );

      console.log(
        "Resposta recebida:",
        response.status,
        response.headers.get("content-type"),
      );

      if (!response.ok) {
        const errorText = await response.text();
        console.error("Erro do servidor:", errorText);
        throw new Error("Erro ao gerar PDF no servidor");
      }

      const blob = await response.blob();
      console.log("Blob criado:", blob.size, "bytes, tipo:", blob.type);

      // Verificar se é um PDF válido
      if (!blob.type.includes("pdf")) {
        console.warn("Aviso: o blob não é um PDF válido. Tipo:", blob.type);
      }

      const url = window.URL.createObjectURL(blob);
      console.log("URL do objeto criada:", url);

      const a = document.createElement("a");
      a.style.display = "none";
      a.href = url;
      a.download = `CV_${cvData.nome.replace(/\s+/g, "_")}.pdf`;
      a.target = "_blank"; // Remover se causar problemas

      document.body.appendChild(a);
      console.log("Elemento <a> adicionado ao DOM, iniciando clique...");

      a.click();
      console.log("Clique executado");

      setTimeout(() => {
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
        console.log("Limpeza concluída");
      }, 500);

      alert("PDF gerado com sucesso!");
    } catch (error) {
      console.error("Erro completo:", error);
      alert("Erro ao gerar PDF: " + error.message);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleGenerateDOCX = async () => {
    setIsGenerating(true);
    try {
      console.log("Iniciando geração de DOCX...");
      const response = await fetch(
        "http://localhost:3001/api/cv/generate-docx",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(cvData),
        },
      );

      console.log("Resposta recebida:", response.status);

      if (!response.ok) {
        const errorText = await response.text();
        console.error("Erro do servidor:", errorText);
        throw new Error("Erro ao gerar DOCX no servidor");
      }

      const blob = await response.blob();
      console.log("Blob criado:", blob.size, "bytes");

      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.style.display = "none";
      a.href = url;
      a.download = `CV_${cvData.nome.replace(/\s+/g, "_")}.docx`;
      document.body.appendChild(a);
      a.click();

      setTimeout(() => {
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
      }, 100);

      alert("DOCX gerado com sucesso!");
    } catch (error) {
      console.error("Erro completo:", error);
      alert("Erro ao gerar DOCX: " + error.message);
    } finally {
      setIsGenerating(false);
    }
  };

  if (previewMode) {
    return (
      <div className="min-h-screen bg-gray-100 p-8">
        <div className="max-w-4xl mx-auto bg-white shadow-lg">
          <div className="p-8">
            <button
              onClick={() => setPreviewMode(false)}
              className="mb-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              ← Voltar ao Editor
            </button>
            <CVPreview data={cvData} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              Editor de Curriculum Vitae
            </h1>
            <p className="text-gray-600">
              Crie e personalize seu CV profissional
            </p>

            <div className="flex gap-3 mt-4">
              <button
                onClick={handleSave}
                disabled={isSaving}
                className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Save className="w-4 h-4" />
                {isSaving ? "Salvando..." : "Salvar"}
              </button>
              <button
                onClick={() => setPreviewMode(true)}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                <Eye className="w-4 h-4" />
                Pré-visualizar
              </button>
              <button
                onClick={handleGeneratePDF}
                disabled={isGenerating}
                className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Download className="w-4 h-4" />
                {isGenerating ? "Gerando..." : "Gerar PDF"}
              </button>
              <button
                onClick={handleGenerateDOCX}
                disabled={isGenerating}
                className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Download className="w-4 h-4" />
                {isGenerating ? "Gerando..." : "Gerar DOCX"}
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="flex border-b">
              {[
                "info",
                "experiencia",
                "formacao",
                "certificacoes",
                "competencias",
              ].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-1 py-3 px-4 font-semibold transition ${
                    activeTab === tab
                      ? "bg-blue-600 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {tab === "info" && "Informações Básicas"}
                  {tab === "experiencia" && "Experiência"}
                  {tab === "formacao" && "Formação"}
                  {tab === "certificacoes" && "Certificações"}
                  {tab === "competencias" && "Competências"}
                </button>
              ))}
            </div>

            <div className="p-6">
              {/* Tab: Informações Básicas */}
              {activeTab === "info" && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Nome Completo
                    </label>
                    <input
                      type="text"
                      value={cvData.nome}
                      onChange={(e) => updateField("nome", e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Título Profissional
                    </label>
                    <input
                      type="text"
                      value={cvData.titulo}
                      onChange={(e) => updateField("titulo", e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Contacto
                    </label>
                    <input
                      type="text"
                      value={cvData.contato}
                      onChange={(e) => updateField("contato", e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Sumário Profissional
                    </label>
                    <textarea
                      value={cvData.sumario}
                      onChange={(e) => updateField("sumario", e.target.value)}
                      rows={6}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
              )}

              {/* Tab: Experiência */}
              {activeTab === "experiencia" && (
                <div className="space-y-6">
                  {cvData.experiencias.map((exp, index) => (
                    <div
                      key={index}
                      className="border border-gray-200 rounded-lg p-4 bg-gray-50"
                    >
                      <div className="flex justify-between items-center mb-4">
                        <h3 className="font-semibold text-gray-800">
                          Experiência #{index + 1}
                        </h3>
                        <button
                          onClick={() => removeExperiencia(index)}
                          className="text-red-600 hover:text-red-800"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                      <div className="grid grid-cols-2 gap-4 mb-4">
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Cargo
                          </label>
                          <input
                            type="text"
                            value={exp.cargo}
                            onChange={(e) =>
                              updateExperiencia(index, "cargo", e.target.value)
                            }
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Data
                          </label>
                          <input
                            type="text"
                            value={exp.data}
                            onChange={(e) =>
                              updateExperiencia(index, "data", e.target.value)
                            }
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                          />
                        </div>
                      </div>
                      <div className="mb-4">
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Empresa
                        </label>
                        <input
                          type="text"
                          value={exp.empresa}
                          onChange={(e) =>
                            updateExperiencia(index, "empresa", e.target.value)
                          }
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Descrição das Atividades
                        </label>
                        {exp.descricao.map((desc, descIndex) => (
                          <div key={descIndex} className="flex gap-2 mb-2">
                            <input
                              type="text"
                              value={desc}
                              onChange={(e) =>
                                updateDescricao(
                                  index,
                                  descIndex,
                                  e.target.value,
                                )
                              }
                              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg"
                            />
                            <button
                              onClick={() => {
                                const newExp = [...cvData.experiencias];
                                newExp[index].descricao = newExp[
                                  index
                                ].descricao.filter((_, i) => i !== descIndex);
                                setCvData((prev) => ({
                                  ...prev,
                                  experiencias: newExp,
                                }));
                              }}
                              className="text-red-600 hover:text-red-800"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                        <button
                          onClick={() => addDescricao(index)}
                          className="flex items-center gap-2 text-blue-600 hover:text-blue-800 text-sm mt-2"
                        >
                          <Plus className="w-4 h-4" /> Adicionar Atividade
                        </button>
                      </div>
                    </div>
                  ))}
                  <button
                    onClick={addExperiencia}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    <Plus className="w-5 h-5" /> Nova Experiência
                  </button>
                </div>
              )}

              {/* Tab: Formação */}
              {activeTab === "formacao" && (
                <div className="space-y-4">
                  {cvData.formacao.map((form, index) => (
                    <div
                      key={index}
                      className="border border-gray-200 rounded-lg p-4 bg-gray-50"
                    >
                      <div className="flex justify-between items-center mb-4">
                        <h3 className="font-semibold text-gray-800">
                          Formação #{index + 1}
                        </h3>
                        <button
                          onClick={() => removeFormacao(index)}
                          className="text-red-600 hover:text-red-800"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                      <div className="grid grid-cols-2 gap-4 mb-4">
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Curso
                          </label>
                          <input
                            type="text"
                            value={form.curso}
                            onChange={(e) =>
                              updateFormacao(index, "curso", e.target.value)
                            }
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Data
                          </label>
                          <input
                            type="text"
                            value={form.data}
                            onChange={(e) =>
                              updateFormacao(index, "data", e.target.value)
                            }
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Instituição
                        </label>
                        <input
                          type="text"
                          value={form.instituicao}
                          onChange={(e) =>
                            updateFormacao(index, "instituicao", e.target.value)
                          }
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                        />
                      </div>
                    </div>
                  ))}
                  <button
                    onClick={addFormacao}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    <Plus className="w-5 h-5" /> Nova Formação
                  </button>
                </div>
              )}

              {/* Tab: Certificações */}
              {activeTab === "certificacoes" && (
                <div className="space-y-4">
                  {cvData.certificacoes.map((cert, index) => (
                    <div
                      key={index}
                      className="border border-gray-200 rounded-lg p-4 bg-gray-50"
                    >
                      <div className="flex justify-between items-center mb-4">
                        <h3 className="font-semibold text-gray-800">
                          Certificação #{index + 1}
                        </h3>
                        <button
                          onClick={() => removeCertificacao(index)}
                          className="text-red-600 hover:text-red-800"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                      <div className="grid grid-cols-2 gap-4 mb-4">
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Curso
                          </label>
                          <input
                            type="text"
                            value={cert.curso}
                            onChange={(e) =>
                              updateCertificacao(index, "curso", e.target.value)
                            }
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Data
                          </label>
                          <input
                            type="text"
                            value={cert.data}
                            onChange={(e) =>
                              updateCertificacao(index, "data", e.target.value)
                            }
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Instituição
                        </label>
                        <input
                          type="text"
                          value={cert.instituicao}
                          onChange={(e) =>
                            updateCertificacao(
                              index,
                              "instituicao",
                              e.target.value,
                            )
                          }
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                        />
                      </div>
                    </div>
                  ))}
                  <button
                    onClick={addCertificacao}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    <Plus className="w-5 h-5" /> Nova Certificação
                  </button>
                </div>
              )}

              {/* Tab: Competências */}
              {activeTab === "competencias" && (
                <div className="space-y-6">
                  {Object.entries(cvData.competencias).map(
                    ([categoria, skills]) => (
                      <div
                        key={categoria}
                        className="border border-gray-200 rounded-lg p-4 bg-gray-50"
                      >
                        <div className="flex justify-between items-center mb-4">
                          <h3 className="font-semibold text-gray-800">
                            {categoria}
                          </h3>
                          <button
                            onClick={() => {
                              const newComp = { ...cvData.competencias };
                              delete newComp[categoria];
                              setCvData((prev) => ({
                                ...prev,
                                competencias: newComp,
                              }));
                            }}
                            className="text-red-600 hover:text-red-800"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                        {skills.map((skill, index) => (
                          <div key={index} className="flex gap-2 mb-2">
                            <input
                              type="text"
                              value={skill}
                              onChange={(e) =>
                                updateCompetencia(
                                  categoria,
                                  index,
                                  e.target.value,
                                )
                              }
                              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg"
                            />
                            <button
                              onClick={() =>
                                removeCompetencia(categoria, index)
                              }
                              className="text-red-600 hover:text-red-800"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                        <button
                          onClick={() => addCompetencia(categoria)}
                          className="flex items-center gap-2 text-blue-600 hover:text-blue-800 text-sm mt-2"
                        >
                          <Plus className="w-4 h-4" /> Adicionar Competência
                        </button>
                      </div>
                    ),
                  )}
                  <button
                    onClick={addCompetenciaCategoria}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    <Plus className="w-5 h-5" /> Nova Categoria
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CVPreview({ data }) {
  return (
    <div className="cv-preview" style={{ fontFamily: "Segoe UI, sans-serif" }}>
      <div style={{ textAlign: "center", padding: "40px 20px 30px" }}>
        <h1
          style={{
            fontSize: "32px",
            fontWeight: 700,
            color: "#1a1a1a",
            marginBottom: "8px",
          }}
        >
          {data.nome}
        </h1>
        <div style={{ fontSize: "16px", color: "#666", marginBottom: "15px" }}>
          {data.titulo}
        </div>
        <div style={{ fontSize: "13px", color: "#555" }}>{data.contato}</div>
      </div>

      <div style={{ height: "2px", background: "#333", margin: "0 20px" }} />

      <div style={{ padding: "20px 40px" }}>
        <h2
          style={{
            fontSize: "18px",
            fontWeight: 700,
            marginBottom: "12px",
            textTransform: "uppercase",
          }}
        >
          SUMÁRIO
        </h2>
        <p
          style={{
            color: "#444",
            lineHeight: 1.7,
            fontSize: "14px",
            textAlign: "justify",
          }}
        >
          {data.sumario}
        </p>
      </div>

      <div style={{ padding: "20px 40px" }}>
        <h2
          style={{
            fontSize: "18px",
            fontWeight: 700,
            marginBottom: "12px",
            textTransform: "uppercase",
          }}
        >
          EXPERIÊNCIA PROFISSIONAL
        </h2>
        {data.experiencias.map((exp, i) => (
          <div key={i} style={{ marginBottom: "18px" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "8px",
              }}
            >
              <div style={{ fontSize: "16px", fontWeight: 600 }}>
                {exp.cargo}
              </div>
              <div style={{ fontSize: "13px", color: "#666", fontWeight: 600 }}>
                {exp.data}
              </div>
            </div>
            <div
              style={{
                fontSize: "14px",
                color: "#555",
                fontStyle: "italic",
                marginBottom: "10px",
              }}
            >
              {exp.empresa}
            </div>
            <ul style={{ listStyle: "none", paddingLeft: 0 }}>
              {exp.descricao.map((desc, j) => (
                <li
                  key={j}
                  style={{
                    color: "#444",
                    fontSize: "13px",
                    marginBottom: "6px",
                    paddingLeft: "15px",
                    position: "relative",
                  }}
                >
                  <span style={{ position: "absolute", left: 0 }}>•</span>
                  {desc}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div style={{ padding: "20px 40px" }}>
        <h2
          style={{
            fontSize: "18px",
            fontWeight: 700,
            marginBottom: "12px",
            textTransform: "uppercase",
          }}
        >
          FORMAÇÃO ACADÉMICA
        </h2>
        {data.formacao.map((form, i) => (
          <div key={i} style={{ marginBottom: "15px" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "5px",
              }}
            >
              <div style={{ fontSize: "15px", fontWeight: 600 }}>
                {form.curso}
              </div>
              <div style={{ fontSize: "13px", color: "#666" }}>{form.data}</div>
            </div>
            <div style={{ fontSize: "13px", color: "#555" }}>
              {form.instituicao}
            </div>
          </div>
        ))}
      </div>

      {/* Certificações */}
      <div style={{ padding: "20px 40px" }}>
        <h2
          style={{
            fontSize: "18px",
            fontWeight: 700,
            color: "#1a1a1a",
            marginBottom: "12px",
            textTransform: "uppercase",
            letterSpacing: "0.5px",
          }}
        >
          Certificações Profissionais
        </h2>
        {data.certificacoes.map((cert, index) => (
          <div key={index} style={{ marginBottom: "15px" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "5px",
              }}
            >
              <div
                style={{ fontSize: "15px", fontWeight: 600, color: "#1a1a1a" }}
              >
                {cert.curso}
              </div>
              <div style={{ fontSize: "13px", color: "#666", fontWeight: 600 }}>
                {cert.data}
              </div>
            </div>
            <div
              style={{ fontSize: "13px", color: "#555", fontStyle: "italic" }}
            >
              {cert.instituicao}
            </div>
          </div>
        ))}
      </div>

      {/* Competências */}
      <div style={{ padding: "20px 40px" }}>
        <h2
          style={{
            fontSize: "18px",
            fontWeight: 700,
            color: "#1a1a1a",
            marginBottom: "12px",
            textTransform: "uppercase",
            letterSpacing: "0.5px",
          }}
        >
          Competências
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "20px",
            marginTop: "15px",
          }}
        >
          {Object.entries(data.competencias).map(([categoria, skills]) => (
            <div key={categoria}>
              <h3
                style={{
                  fontSize: "14px",
                  fontWeight: 600,
                  color: "#1a1a1a",
                  marginBottom: "8px",
                  paddingBottom: "5px",
                  borderBottom: "2px solid #333",
                }}
              >
                {categoria}
              </h3>
              <ul style={{ listStyle: "none", paddingLeft: 0 }}>
                {skills.map((skill, i) => (
                  <li
                    key={i}
                    style={{
                      color: "#444",
                      fontSize: "13px",
                      lineHeight: 1.6,
                      marginBottom: "4px",
                    }}
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
