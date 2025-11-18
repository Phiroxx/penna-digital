import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  HelpCircle, CheckCircle, XCircle, ChevronLeft, ChevronRight, 
  BarChart3, Users, Database, Zap, Download, MessageCircle,
  Play, Target, Calendar, Brain, FileText, Mail
} from 'lucide-react';

const App = () => {
  const [currentModule, setCurrentModule] = useState(0);
  const [answers, setAnswers] = useState({});
  const [draggedItem, setDraggedItem] = useState(null);
  const [crmItems, setCrmItems] = useState([]);
  const [erpItems, setErpItems] = useState([]);
  const [completedModules, setCompletedModules] = useState(new Set());
  const [showScore, setShowScore] = useState(false);

  const [showIntro, setShowIntro] = useState(true);

  const modules = [
    { id: 0, title: "¿Qué son CRM y ERP?" },
    { id: 1, title: "Hook Inicial" },
    { id: 2, title: "Quiz Diagnóstico: ¿CRM o ERP?" },
    { id: 3, title: "ERP Explicado" },
    { id: 4, title: "CRM Explicado" },
    { id: 5, title: "Nuestra Realidad Actual Ejemplo (Petrocom - Tandil)" },
    { id: 6, title: "Lo Que Necesitamos" },
    { id: 7, title: "Proceso de Selección (30 días)" },
    { id: 8, title: "Próximos Pasos" }
  ];

  const diagnosticCases = [
    { id: 1, text: "EC registra pedido de combustibles, baterías, repuestos y lubricantes en papel", category: "erp" },
    { id: 2, text: "EC quiere saber cómo lograr su objetivo mensual en repuestos", category: "crm" },
    { id: 3, text: "Nuevo EC no sabe cómo manejar objeciones habituales del cliente Z", category: "crm" },
    { id: 4, text: "Responsable de depósito necesita stock actual de baterías para reponer", category: "erp" },
    { id: 5, text: "Cliente llama para quejarse: ¿dónde cargo la conversación?", category: "crm" },
    { id: 6, text: "Softland: ¿es un CRM, un ERP, ambos o ninguno?", category: "erp" }
  ];

  const initialDragState = {
    crm: [],
    erp: [],
    unassigned: [...diagnosticCases]
  };

  const [dragState, setDragState] = useState(initialDragState);

  const handleDragStart = (e, item) => {
    setDraggedItem(item);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (category) => {
    if (draggedItem) {
      setDragState(prev => ({
        ...prev,
        unassigned: prev.unassigned.filter(i => i.id !== draggedItem.id),
        [category]: [...prev[category], draggedItem]
      }));
      setDraggedItem(null);
    }
  };

  const resetDrag = () => {
    setDragState(initialDragState);
    setShowScore(false);
  };

  const calculateScore = () => {
    const correctCRM = dragState.crm.filter(i => i.category === 'crm').length;
    const correctERP = dragState.erp.filter(i => i.category === 'erp').length;
    return correctCRM + correctERP;
  };

  const handleModuleComplete = (moduleId) => {
    setCompletedModules(prev => new Set([...prev, moduleId]));
  };

  const nextModule = () => {
    if (currentModule < modules.length - 1) {
      setCurrentModule(prev => prev + 1);
    }
  };

  const prevModule = () => {
    if (currentModule > 0) {
      setCurrentModule(prev => prev - 1);
    }
  };

  const erpFunctions = [
    { id: 1, text: "Control de stock en tiempo real", correct: true, type: "erp" },
    { id: 2, text: "Facturación electrónica", correct: true, type: "erp" },
    { id: 3, text: "Gestión de compras a proveedores", correct: true, type: "erp" },
    { id: 4, text: "Control de cuentas por cobrar", correct: true, type: "erp" },
    { id: 5, text: "Recordar cumpleaños de clientes", correct: false, type: "crm" },
    { id: 6, text: "Sugerir contactos según historial", correct: false, type: "crm" },
    { id: 7, text: "Registrar objeciones en ventas", correct: false, type: "crm" },
    { id: 8, text: "Seguimiento a clientes potenciales no contactados", correct: false, type: "crm" }
  ];

  const clientProfileItems = [
    { id: 1, text: "Horarios y días de entrega preferidos", useful: true },
    { id: 2, text: "Historial de compras reciente", useful: true },
    { id: 3, text: "Contactos clave y roles", useful: true },
    { id: 4, text: "Comportamiento frente a promociones", useful: true },
    { id: 5, text: "Club favorito del dueño", useful: false },
    { id: 6, text: "Hobbies del dueño", useful: false },
    { id: 7, text: "Última conversación informal", useful: false },
    { id: 8, text: "Potenciales clientes cerca de ese establecimiento", useful: false }
  ];

  const timelineItems = [
    { time: "8:00", event: "Llegan a la empresa (Petrocom, Tandil) - entrega documentación/pagos y reciben documentos de entrega", icon: <Users className="w-5 h-5" />, type: "admin" },
    { time: "9:30–10:00", event: "Salen cargados", icon: <Zap className="w-5 h-5" />, type: "travel" },
    { time: "10:15–13:00", event: "Visitan 1–3 clientes (máximo)", icon: <Users className="w-5 h-5" />, type: "value" },
    { time: "13:00–15:00", event: "Tareas administrativas (sin clientes industriales)", icon: <FileText className="w-5 h-5" />, type: "bureaucracy" },
    { time: "15:00–17:00", event: "Continúan visitas comerciales", icon: <Users className="w-5 h-5" />, type: "value" },
    { time: "19:00–20:00", event: "Regreso a domicilio", icon: <Zap className="w-5 h-5" />, type: "travel" }
  ];

  const features = [
    { id: 1, text: "Registro de oportunidades comerciales", category: "crm" },
    { id: 2, text: "Alertas automáticas de clientes inactivos", category: "crm" },
    { id: 3, text: "Historial completo de interacciones por cliente", category: "crm" },
    { id: 4, text: "Control de stock en tiempo real", category: "erp" },
    { id: 5, text: "Facturación integrada con AFIP", category: "erp" },
    { id: 6, text: "Gestión de compras y proveedores", category: "erp" },
    { id: 7, text: "Sincronización automática entre CRM y ERP", category: "integration" },
    { id: 8, text: "Reportes en tiempo real para toma de decisiones", category: "integration" },
    { id: 9, text: "Acceso móvil sin conexión (offline)", category: "integration" },
    { id: 10, text: "Integración nativa con Softland u otro ERP", category: "integration" },
    { id: 11, text: "Dashboard ejecutivo personalizable", category: "integration" }
  ];

  const roadmapSteps = [
    { day: "Día 1–3", title: "Alineación de conceptos", status: "done", icon: <CheckCircle className="w-5 h-5 text-green-600" /> },
    { day: "Sem 1–2", title: "Relevamiento con Ejecutivos Comerciales y de herramientas", status: "pending", icon: <Target className="w-5 h-5 text-gray-400" /> },
    { day: "Sem 2–3", title: "Evaluación técnica con área de Sistemas", status: "pending", icon: <Brain className="w-5 h-5 text-gray-400" /> },
    { day: "Sem 3–4", title: "Selección de 3 finalistas", status: "pending", icon: <Calendar className="w-5 h-5 text-gray-400" /> },
    { day: "19 dic.", title: "Decisión final para la implementación", status: "pending", icon: <FileText className="w-5 h-5 text-gray-400" /> }
  ];

  const pdfSummary = "data:application/pdf;base64,JVBERi0xLjcKCjEgMCBvYmoKPDwKL1R5cGUgL0NhdGFsb2cKL1BhZ2VzIDIgMCBSCj4+CmVuZG9iagoKMiAwIG9iago8PAovVHlwZSAvUGFnZXMKL0tpZHMgWzMgMCBSXQovQ291bnQgMQo+PgplbmRvYmoKCjMgMCBvYmoKPDwKL1R5cGUgL1BhZ2UKL1BhcmVudCAyIDAgUgovTWVkaWFCb3ggWzAgMCA2MTIgNzkyXQovQ29udGVudHMgNCAwIFIKL1Jlc291cmNlcyA8PAovRm9udCA8PAovRjEgNSAwIFIKPj4KPj4KPj4KZW5kb2JqCgo0IDAgb2JqCjw8Ci9MZW5ndGggMTQ0Cj4+CnN0cmVhbQpxCkJUCi9GMSAxMiBUZgoxMDAgNzAwIFRkCihSZXN1bWVuIEVqZWN1dGl2byAtIEdydXBvIFBlbm5hKSBUagpFVApxCmVuZHN0cmVhbQplbmRvYmoKCjUgMCBvYmoKPDwKL1R5cGUgL0ZvbnQKL1N1YnR5cGUgL1R5cGUxCi9CYXNlRm9udCAvSGVsdmV0aWNhCj4+CmVuZG9iagoKeHJlZgowIDYKMDAwMDAwMDAwMCA2NTUzNSBmIAowMDAwMDAwMDE1IDAwMDAwIG4gCjAwMDAwMDAwNjQgMDAwMDAgbiAKMDAwMDAwMDExNSAwMDAwMCBuIAowMDAwMDAwMjQwIDAwMDAwIG4gCjAwMDAwMDA0NDAgMDAwMDAgbiAKdHJhaWxlcgo8PAovU2l6ZSA2Ci9Sb290IDEgMCBSCj4+CnN0YXJ0eHJlZgo1MTIKJSVFT0YK";

  const ModuleProgress = () => (
    <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
      <div 
        className="bg-gradient-to-r from-teal-700 to-teal-800 h-2 rounded-full transition-all duration-500"
        style={{ width: `${((currentModule + 1) / modules.length) * 100}%` }}
      />
    </div>
  );

  const ModuleNavigation = () => (
    <div className="flex justify-between mt-6">
      <button
        onClick={prevModule}
        disabled={currentModule === 0}
        className={`flex items-center px-4 py-2 rounded-lg font-medium ${
          currentModule === 0 
            ? 'text-gray-400 cursor-not-allowed' 
            : 'text-teal-800 hover:bg-teal-50'
        }`}
      >
        <ChevronLeft className="w-4 h-4 mr-1" />
        Anterior
      </button>
      <button
        onClick={nextModule}
        disabled={currentModule === modules.length - 1}
        className={`flex items-center px-4 py-2 rounded-lg font-medium ${
          currentModule === modules.length - 1 
            ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
            : 'bg-amber-500 hover:bg-amber-600 text-white'
        }`}
      >
        Siguiente
        <ChevronRight className="w-4 h-4 ml-1" />
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans">
      <header className="bg-teal-800 text-white py-4 px-4 shadow-md">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-xl font-bold">Transformación Digital</h1>
            <p className="text-teal-100 text-sm">Grupo Penna • Div. Agro & Nuevos Negocios</p>
          </div>
          <div className="text-right text-sm">
            <div className="font-medium">Módulo {currentModule + 1} de {modules.length}</div>
            <ModuleProgress />
          </div>
        </div>
      </header>

      {showIntro && currentModule === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="max-w-4xl mx-auto p-4 pb-20"
        >
          <div className="bg-teal-50 rounded-2xl p-6 border border-teal-200 mb-6">
            <h2 className="text-2xl font-bold text-teal-800 text-center mb-4">Antes de empezar: conceptos clave</h2>
            
            <div className="space-y-5">
              <div className="p-4 bg-white rounded-xl border-l-4 border-blue-500">
                <h3 className="font-bold text-blue-700 flex items-center">
                  <Users className="w-5 h-5 mr-2" /> CRM: Gestión de Relaciones con Clientes
                </h3>
                <p className="mt-2 text-gray-700">
                  Es el <strong>sistema que gestiona toda la información y el historial de interacción con los clientes</strong>. 
                  Automatiza tareas de ventas, servicio y marketing. 
                  Piensa en él como la <em>"memoria del Ejecutivo Comercial"</em>.
                </p>
              </div>

              <div className="p-4 bg-white rounded-xl border-l-4 border-indigo-600">
                <h3 className="font-bold text-indigo-800 flex items-center">
                  <Database className="w-5 h-5 mr-2" /> ERP: Planificación de Recursos Empresariales
                </h3>
                <p className="mt-2 text-gray-700">
                  Es el <strong>sistema que gestiona operaciones internas</strong>: stock, compras, facturación, contabilidad. 
                  Es el <em>"motor de la empresa"</em>. 
                  Ejemplo: Softland es un ERP.
                </p>
              </div>

              <div className="p-4 bg-amber-50 rounded-xl border-l-4 border-amber-500">
                <p className="font-medium text-amber-800">
                  🔹 <strong>EC = Ejecutivo Comercial</strong> — nuestro rol clave en el campo.
                </p>
                <p className="mt-2 text-gray-700">
                  Hoy, muchos procesos están en papel, sin sincronización ni visión unificada. 
                  Necesitamos <strong>CRM + ERP + integración</strong> para potenciar su labor.
                </p>
              </div>
            </div>

            <div className="text-center mt-6">
              <button
                onClick={() => {
                  setShowIntro(false);
                  handleModuleComplete(0);
                  nextModule();
                }}
                className="bg-teal-700 hover:bg-teal-800 text-white font-bold py-3 px-8 rounded-xl flex items-center mx-auto"
              >
                Comenzar <ChevronRight className="ml-2 w-5 h-5" />
              </button>
            </div>
          </div>
          <ModuleNavigation />
        </motion.div>
      )}

      {!showIntro && (
        <main className="max-w-4xl mx-auto p-4 pb-20">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentModule}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }} 
              transition={{ duration: 0.3 }}
              className="py-6"
            >
              {currentModule === 1 && (
                <div className="space-y-6">
                  <div className="text-center">
                    <h2 className="text-2xl font-bold text-teal-800 mb-4">
                      ¿Cuánto tiempo dedican nuestros Ejecutivos Comerciales a gestión comercial real?
                    </h2>
                    <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
                      {[80, 60, 40, 20].map((pct) => (
                        <button
                          key={pct}
                          onClick={() => {
                            setAnswers(prev => ({ ...prev, hook: pct }));
                            if (pct >= 60) {
                            } else {
                              handleModuleComplete(1);
                            }
                          }}
                          className="py-4 bg-white border-2 border-teal-200 rounded-xl text-teal-800 font-bold text-lg shadow hover:bg-teal-50 transition-colors"
                        >
                          {pct}%
                        </button>
                      ))}
                    </div>
                  </div>

                  {answers.hook !== undefined && (
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="mt-8 bg-gradient-to-br from-amber-50 to-red-50 rounded-2xl p-6 border"
                    >
                      <div className="text-center">
                        {answers.hook >= 60 ? (
                          <>
                            <div className="text-5xl font-bold text-red-700 mb-2">⚠️</div>
                            <p className="text-lg font-semibold text-gray-800">
                              Esa percepción es comprensible, pero no refleja la realidad operativa.
                            </p>
                            <p className="mt-3 text-gray-700 max-w-2xl mx-auto">
                              Estudios internos y registros de campo indican que <strong>menos del 30%</strong> del tiempo se dedica a valor comercial directo.
                              El resto se va en traslados, esperas y tareas administrativas manuales.
                            </p>
                            <p className="mt-3 font-medium text-red-700">
                              Esto repercute en una gestión comercial deficiente y oportunidades perdidas.
                            </p>
                          </>
                        ) : (
                          <>
                            <div className="text-5xl font-bold text-teal-800 mb-2">
                              {answers.hook}% → <span className="text-red-600">menos del 30%</span>
                            </div>
                            <p className="text-lg font-semibold text-gray-800">
                              Solo {answers.hook}% es valor comercial real.
                            </p>
                            <p className="mt-4 text-gray-700 max-w-2xl mx-auto">
                              El resto se va en traslados, burocracia manual y tiempos muertos. 
                              Esto no es eficiencia: es oportunidad perdida.
                            </p>
                          </>
                        )}
                        <div className="mt-6 flex justify-center">
                          <button
                            onClick={nextModule}
                            className="bg-amber-500 hover:bg-amber-600 text-white font-bold py-3 px-8 rounded-xl flex items-center"
                          >
                            Entendido <ChevronRight className="ml-2 w-5 h-5" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>
              )}

              {currentModule === 2 && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-teal-800">¿Qué gobierna o maneja el CRM? ¿Y el ERP?</h2>
                  <p className="text-gray-600">
                    Clasifica estos casos reales del día a día. <br />
                    <span className="font-medium">Softland es un sistema ERP</span>.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
                    <div className="bg-gray-50 rounded-xl p-4">
                      <h3 className="font-bold text-gray-700 mb-3 flex items-center">
                        <HelpCircle className="w-5 h-5 mr-2 text-gray-500" />
                        Para clasificar
                      </h3>
                      <div className="space-y-3">
                        {dragState.unassigned.map(item => (
                          <div
                            key={item.id}
                            draggable
                            onDragStart={(e) => handleDragStart(e, item)}
                            className="p-3 bg-white border border-gray-200 rounded-lg shadow-sm cursor-move hover:shadow-md transition-shadow"
                          >
                            {item.text}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div 
                      className="bg-blue-50 rounded-xl p-4 border-2 border-dashed border-blue-300"
                      onDragOver={handleDragOver}
                      onDrop={() => handleDrop('crm')}
                    >
                      <h3 className="font-bold text-blue-800 mb-3 flex items-center">
                        <Users className="w-5 h-5 mr-2" />
                        CRM: Gestión de relaciones con clientes
                      </h3>
                      <div className="space-y-3 min-h-[200px]">
                        {dragState.crm.map(item => (
                          <div key={item.id} className="p-3 bg-blue-100 rounded-lg">
                            {item.text}
                          </div>
                        ))}
                        {dragState.crm.length === 0 && (
                          <div className="text-gray-400 text-center py-8">
                            Ej: seguimiento a clientes, historial, alertas
                          </div>
                        )}
                      </div>
                    </div>

                    <div 
                      className="bg-indigo-50 rounded-xl p-4 border-2 border-dashed border-indigo-300"
                      onDragOver={handleDragOver}
                      onDrop={() => handleDrop('erp')}
                    >
                      <h3 className="font-bold text-indigo-800 mb-3 flex items-center">
                        <Database className="w-5 h-5 mr-2" />
                        ERP: Motor operativo (ej: Softland)
                      </h3>
                      <div className="space-y-3 min-h-[200px]">
                        {dragState.erp.map(item => (
                          <div key={item.id} className="p-3 bg-indigo-100 rounded-lg">
                            {item.text}
                          </div>
                        ))}
                        {dragState.erp.length === 0 && (
                          <div className="text-gray-400 text-center py-8">
                            Ej: stock, facturación, compras, cuentas
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <button
                      onClick={() => {
                        setShowScore(true);
                        handleModuleComplete(2);
                      }}
                      disabled={dragState.unassigned.length > 0}
                      className={`px-5 py-2 rounded-lg font-medium ${
                        dragState.unassigned.length > 0
                          ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                          : 'bg-teal-700 hover:bg-teal-800 text-white'
                      }`}
                    >
                      Ver resultados
                    </button>
                    <button
                      onClick={resetDrag}
                      className="px-5 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                    >
                      Reiniciar
                    </button>
                  </div>

                  {showScore && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-6 p-6 bg-gradient-to-r from-green-50 to-blue-50 rounded-xl border border-green-200"
                    >
                      <div className="text-center">
                        <div className="text-4xl font-bold text-green-700 mb-2">
                          {calculateScore()}/{diagnosticCases.length}
                        </div>
                        <h3 className="text-xl font-bold text-gray-800 mb-3">
                          ¡Excelente trabajo!
                        </h3>
                        <p className="text-gray-700 max-w-2xl mx-auto">
                          Has identificado que <strong>necesitamos ambos sistemas</strong>: 
                          CRM para potenciar la gestión comercial, y ERP (como Softland) para operar con eficiencia. 
                          Pero lo más importante: <span className="font-bold text-teal-800">deben estar integrados</span>.
                        </p>
                        <button
                          onClick={nextModule}
                          className="mt-6 bg-amber-500 hover:bg-amber-600 text-white font-bold py-3 px-8 rounded-xl"
                        >
                          Continuar
                        </button>
                      </div>
                    </motion.div>
                  )}
                </div>
              )}

              {currentModule === 3 && (
                <div className="space-y-6">
                  <div className="text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-indigo-100 text-indigo-700 mb-4">
                      <Database className="w-8 h-8" />
                    </div>
                    <h2 className="text-2xl font-bold text-teal-800">ERP: El Motor de la Empresa</h2>
                    <p className="text-gray-600 max-w-2xl mx-auto mt-2">
                      Como el motor de un camión: invisible para el cliente, pero esencial para mover todo.
                    </p>
                  </div>

                  <div className="bg-indigo-50 rounded-2xl p-6 border border-indigo-200">
                    <h3 className="font-bold text-indigo-800 mb-3">Ejemplo real en Softland ERP</h3>
                    <p className="text-gray-700">
                      Cuando un EC vende 5.000 litros de <strong>combustible</strong>:
                    </p>
                    <ul className="mt-3 space-y-2 text-gray-700 pl-5 list-disc">
                      <li>El sistema actualiza stock en tiempo real</li>
                      <li>Genera orden de carga para logística</li>
                      <li>Registra factura pendiente</li>
                      <li>Actualiza cuentas por cobrar</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-4">Mini-juego: ¿Qué funciones pertenecen al ERP?</h3>
                    <p className="text-gray-600 mb-4">Selecciona solo las 4 funciones correctas</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {erpFunctions.map(item => (
                        <button
                          key={item.id}
                          onClick={() => {
                            const isSelected = crmItems.includes(item.id) || erpItems.includes(item.id);
                            if (!isSelected) {
                              if (item.type === 'erp') {
                                setErpItems(prev => [...prev, item.id]);
                              } else {
                                setCrmItems(prev => [...prev, item.id]);
                              }
                            } else {
                              setCrmItems(prev => prev.filter(id => id !== item.id));
                              setErpItems(prev => prev.filter(id => id !== item.id));
                            }
                          }}
                          className={`p-4 text-left rounded-xl border-2 transition-all ${
                            erpItems.includes(item.id) 
                              ? 'border-green-400 bg-green-50' 
                              : crmItems.includes(item.id)
                              ? 'border-red-400 bg-red-50'
                              : 'border-gray-200 hover:border-teal-300'
                          }`}
                        >
                          <div className="flex items-start">
                            {erpItems.includes(item.id) ? (
                              <CheckCircle className="w-5 h-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                            ) : crmItems.includes(item.id) ? (
                              <XCircle className="w-5 h-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
                            ) : (
                              <div className="w-5 h-5 rounded-full border-2 border-gray-300 mr-2 mt-0.5"></div>
                            )}
                            <span>{item.text}</span>
                          </div>
                        </button>
                      ))}
                    </div>

                    <div className="mt-6">
                      <button
                        onClick={() => {
                          if (erpItems.length === 4 && crmItems.length === 0) {
                            handleModuleComplete(3);
                            nextModule();
                          }
                        }}
                        disabled={erpItems.length !== 4}
                        className={`px-6 py-3 rounded-xl font-bold ${
                          erpItems.length === 4
                            ? 'bg-green-500 hover:bg-green-600 text-white'
                            : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                        }`}
                      >
                        {erpItems.length === 4 ? '¡Correcto! Continuar' : `Selecciona ${4 - erpItems.length} más`}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {currentModule === 4 && (
                <div className="space-y-6">
                  <div className="text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 text-blue-700 mb-4">
                      <Users className="w-8 h-8" />
                    </div>
                    <h2 className="text-2xl font-bold text-teal-800">CRM: La Memoria del Ejecutivo Comercial</h2>
                    <p className="text-gray-600 max-w-2xl mx-auto mt-2">
                      Como un asistente que nunca olvida: recuerda preferencias, historial y oportunidades.
                    </p>
                  </div>

                  <div className="bg-blue-50 rounded-2xl p-6 border border-blue-200">
                    <h3 className="font-bold text-blue-800 mb-3">Caso real: Estación Las Flores</h3>
                    <div className="space-y-3 text-gray-700">
                      <p>• Compra repuestos cada 90 días (última: 15/10)</p>
                      <p>• Prefiere recibir entregas los martes y jueves</p>
                      <p>• Contacto clave: Sr. Martínez (dueño), Srta. López (administración)</p>
                      <p>• Objección habitual: "¿Me das 2 días más de plazo?"</p>
                      <p className="mt-2 font-medium text-blue-700">
                        Con CRM: Alerta automática 5 días antes de la próxima compra.
                      </p>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-4">Arma el perfil ideal de cliente</h3>
                    <p className="text-gray-600 mb-4">Selecciona los 4 datos más útiles para un EC</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {clientProfileItems.map(item => (
                        <button
                          key={item.id}
                          onClick={() => {
                            const currentItems = [...crmItems];
                            const index = currentItems.indexOf(item.id);
                            if (index > -1) {
                              currentItems.splice(index, 1);
                            } else if (currentItems.length < 4) {
                              currentItems.push(item.id);
                            }
                            setCrmItems(currentItems);
                          }}
                          className={`p-4 text-left rounded-xl border-2 transition-all ${
                            crmItems.includes(item.id)
                              ? 'border-green-400 bg-green-50'
                              : 'border-gray-200 hover:border-blue-300'
                          } ${crmItems.length >= 4 && !crmItems.includes(item.id) ? 'opacity-50 cursor-not-allowed' : ''}`}
                          disabled={crmItems.length >= 4 && !crmItems.includes(item.id)}
                        >
                          <div className="flex items-start">
                            {crmItems.includes(item.id) ? (
                              <CheckCircle className="w-5 h-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                            ) : (
                              <div className="w-5 h-5 rounded-full border-2 border-gray-300 mr-2 mt-0.5"></div>
                            )}
                            <span>{item.text}</span>
                          </div>
                        </button>
                      ))}
                    </div>

                    <div className="mt-6">
                      <button
                        onClick={() => {
                          const correctCount = crmItems.filter(id => 
                            clientProfileItems.find(i => i.id === id)?.useful
                          ).length;
                          if (correctCount === 4) {
                            handleModuleComplete(4);
                            nextModule();
                          }
                        }}
                        disabled={crmItems.length !== 4}
                        className={`px-6 py-3 rounded-xl font-bold ${
                          crmItems.length === 4
                            ? 'bg-green-500 hover:bg-green-600 text-white'
                            : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                        }`}
                      >
                        {crmItems.length === 4 ? '¡Perfecto! Continuar' : `Selecciona ${4 - crmItems.length} más`}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {currentModule === 5 && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-teal-800 text-center">
                    Nuestra Realidad Actual Ejemplo (Petrocom - Tandil)
                  </h2>
                  <p className="text-gray-600 text-center max-w-2xl mx-auto">
                    Timeline típico de un Ejecutivo Comercial
                  </p>

                  <div className="space-y-4">
                    {timelineItems.map((item, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className={`p-4 rounded-xl flex items-start ${
                          item.type === 'value' 
                            ? 'bg-green-50 border-l-4 border-green-500' 
                            : item.type === 'bureaucracy' || item.type === 'admin'
                            ? 'bg-yellow-50 border-l-4 border-yellow-500'
                            : 'bg-red-50 border-l-4 border-red-500'
                        }`}
                      >
                        <div className="mr-4 mt-1 flex-shrink-0">
                          {item.icon}
                        </div>
                        <div>
                          <div className="font-bold">{item.time}</div>
                          <div className="mt-1">{item.event}</div>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  <div className="mt-8 p-6 bg-gradient-to-r from-teal-50 to-amber-50 rounded-xl border border-teal-200">
                    <h3 className="font-bold text-teal-800 text-lg mb-3">Oportunidades de mejora</h3>
                    <ul className="space-y-2 text-gray-700 pl-5 list-disc">
                      <li>Documentación en papel: fácil de perder o dañar</li>
                      <li>Somos una empresa de entregas que vende: sin stock/prices en tiempo real</li>
                      <li>Sin inteligencia comercial: no se identifican oportunidades ocultas</li>
                      <li>Falta de visibilidad para la toma de decisiones</li>
                      <li>No tenemos control comercial de nuestra Empresa/Territorio</li>
                    </ul>
                    <button
                      onClick={() => {
                        handleModuleComplete(5);
                        nextModule();
                      }}
                      className="mt-6 bg-amber-500 hover:bg-amber-600 text-white font-bold py-3 px-8 rounded-xl"
                    >
                      Continuar
                    </button>
                  </div>
                </div>
              )}

              {currentModule === 6 && (
                <div className="space-y-6">
                  <div className="text-center">
                    <h2 className="text-2xl font-bold text-teal-800">Lo Que Necesitamos</h2>
                    <p className="text-xl text-amber-700 font-bold mt-2">
                      Potencia Comercial + Información Confiable para Decisiones
                    </p>
                  </div>

                  <div className="space-y-4">
                    {features.map((feature, index) => (
                      <motion.div
                        key={feature.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="p-4 bg-white border border-gray-200 rounded-xl hover:shadow-md transition-shadow"
                      >
                        <div className="flex items-start">
                          <div className="mr-3 mt-1">
                            <div className={`w-3 h-3 rounded-full ${
                              feature.category === 'crm' ? 'bg-blue-500' :
                              feature.category === 'erp' ? 'bg-indigo-500' : 'bg-amber-500'
                            }`} />
                          </div>
                          <div className="flex-1">
                            <p>{feature.text}</p>
                            <div className="mt-2 flex flex-wrap gap-2">
                              {feature.category === 'crm' && (
                                <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs">
                                  CRM
                                </span>
                              )}
                              {feature.category === 'erp' && (
                                <span className="px-2 py-1 bg-indigo-100 text-indigo-800 rounded text-xs">
                                  ERP
                                </span>
                              )}
                              {feature.category === 'integration' && (
                                <span className="px-2 py-1 bg-amber-100 text-amber-800 rounded text-xs">
                                  Integración
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  <div className="mt-8 p-6 bg-gradient-to-r from-teal-800 to-teal-900 rounded-xl text-white">
                    <div className="text-center">
                      <div className="text-3xl font-bold mb-4">🔑 Conclusión clave</div>
                      <p className="text-lg max-w-3xl mx-auto">
                        NO es solo CRM. NO es solo ERP. <br />
                        <span className="font-bold block mt-2">
                          Es una capa de integración inteligente con Softland <strong>o cualquier ERP</strong>.
                        </span>
                      </p>
                      <button
                        onClick={() => {
                          handleModuleComplete(6);
                          nextModule();
                        }}
                        className="mt-6 bg-amber-500 hover:bg-amber-600 text-teal-900 font-bold py-3 px-8 rounded-xl"
                      >
                        Continuar
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {currentModule === 7 && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-teal-800 text-center">Proceso de Selección (30 días)</h2>
                  <p className="text-gray-600 text-center max-w-2xl mx-auto">
                    Roadmap transparente y validado con usuarios reales
                  </p>

                  <div className="space-y-6">
                    {roadmapSteps.map((step, index) => (
                      <motion.div
                        key={step.day}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className={`p-5 rounded-xl flex items-start ${
                          step.status === 'done' 
                            ? 'bg-green-50 border-l-4 border-green-500' 
                            : 'bg-gray-50 border-l-4 border-gray-300'
                        }`}
                      >
                        <div className="mr-4 mt-1 flex-shrink-0">
                          {step.icon}
                        </div>
                        <div>
                          <div className="font-bold text-lg">{step.day}</div>
                          <div className="mt-1 text-gray-700">{step.title}</div>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  <div className="mt-8 p-6 bg-gradient-to-r from-blue-50 to-teal-50 rounded-xl border border-teal-200">
                    <h3 className="font-bold text-teal-800 text-lg mb-3">💡 Mensaje clave</h3>
                    <p className="text-gray-700">
                      Hoy contamos con un <strong>ERP sólido</strong> (Softland), pero <em>no tenemos CRM</em>. 
                      Por eso, lo que estamos buscando no es un reemplazo, sino una <strong>herramienta móvil inteligente</strong> que:
                    </p>
                    <ul className="mt-3 space-y-2 text-gray-700 pl-6 list-disc">
                      <li>Dé al Ejecutivo Comercial la <strong>agilidad y memoria de un CRM</strong> —directamente en el campo—</li>
                      <li>Se <strong>conecte en tiempo real con nuestro ERP</strong> para operar con información precisa</li>
                      <li>Elimine el papel, las esperas y los errores, <strong>sin romper lo que ya funciona</strong></li>
                    </ul>
                    <p className="mt-3 font-medium text-teal-800">
                      En otras palabras: buscamos <strong>el puente</strong> entre el motor (ERP) y el conductor (EC).
                    </p>
                  </div>

                  <div className="mt-8 text-center">
                    <button
                      onClick={() => {
                        handleModuleComplete(7);
                        nextModule();
                      }}
                      className="bg-amber-500 hover:bg-amber-600 text-white font-bold py-4 px-10 rounded-xl text-lg"
                    >
                      Ver próximos pasos
                    </button>
                  </div>
                </div>
              )}

              {currentModule === 8 && (
                <div className="space-y-8">
                  <div className="text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-teal-600 to-teal-700 text-white mb-4">
                      <Target className="w-8 h-8" />
                    </div>
                    <h2 className="text-2xl font-bold text-teal-800">Oportunidad Histórica</h2>
                    <p className="text-xl text-gray-700 max-w-2xl mx-auto mt-2">
                      Profesionalizar nuestro proceso comercial con tecnología alineada a nuestras necesidades reales.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <button
                      onClick={() => {
                        handleModuleComplete(8);
                        alert('✅ Gracias por tu compromiso con la transformación digital de Grupo Penna.');
                      }}
                      className="p-6 bg-green-50 border-2 border-green-200 rounded-xl text-left hover:bg-green-100 transition-colors"
                    >
                      <div className="flex items-center">
                        <CheckCircle className="w-6 h-6 text-green-600 mr-3" />
                        <div>
                          <div className="font-bold text-green-800">Entiendo el proceso de 30 días</div>
                          <div className="text-sm text-green-700 mt-1">Compromiso con la evaluación técnica y validación con usuarios</div>
                        </div>
                      </div>
                    </button>

                    <a
                      href="https://wa.me/5492494050002?text=Hola,%20tengo%20preguntas%20sobre%20el%20proceso%20de%20transformaci%C3%B3n%20digital%20de%20Grupo%20Penna."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-6 bg-blue-50 border-2 border-blue-200 rounded-xl text-left hover:bg-blue-100 transition-colors"
                    >
                      <div className="flex items-center">
                        <MessageCircle className="w-6 h-6 text-blue-600 mr-3" />
                        <div>
                          <div className="font-bold text-blue-800">Tengo preguntas</div>
                          <div className="text-sm text-blue-700 mt-1">WhatsApp: +54 9 2494 05-0002</div>
                        </div>
                      </div>
                    </a>

                    <a
                      href="mailto:olopez@compc.com.ar?subject=Usuario%20quiere%20testear%20herramientas&body=Hola,%20me%20gustar%C3%ADa%20participar%20en%20la%20fase%20de%20pruebas%20de%20las%20herramientas%20de%20transformaci%C3%B3n%20digital."
                      className="p-6 bg-amber-50 border-2 border-amber-200 rounded-xl text-left hover:bg-amber-100 transition-colors"
                    >
                      <div className="flex items-center">
                        <Mail className="w-6 h-6 text-amber-600 mr-3" />
                        <div>
                          <div className="font-bold text-amber-800">Quiero testear las opciones</div>
                          <div className="text-sm text-amber-700 mt-1">Envía mail a olopez@compc.com.ar</div>
                        </div>
                      </div>
                    </a>

                    <a
                      href={pdfSummary}
                      download="resumen-ejecutivo-penna-digital.pdf"
                      className="p-6 bg-teal-50 border-2 border-teal-200 rounded-xl text-left hover:bg-teal-100 transition-colors"
                    >
                      <div className="flex items-center">
                        <Download className="w-6 h-6 text-teal-600 mr-3" />
                        <div>
                          <div className="font-bold text-teal-800">Descargar resumen ejecutivo</div>
                          <div className="text-sm text-teal-700 mt-1">PDF de 1 página con objetivos y cronograma</div>
                        </div>
                      </div>
                    </a>
                  </div>

                  <div className="mt-12 pt-6 border-t border-gray-200 text-center text-gray-600">
                    <p className="font-medium">Grupo Penna • Div. Agro & Nuevos Negocios</p>
                    <p className="text-sm mt-1">
                      Combustibles PC SRL (Brandsen) | Petrocom S.A. (Tandil)
                    </p>
                    <div className="mt-4 flex justify-center space-x-4 text-sm">
                      <span>🔗 bit.ly/penna-digital</span>
                      <span>•</span>
                      <span>📅 Lanzamiento: enero 2026</span>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          <ModuleNavigation />
        </main>
      )}

      {completedModules.size === modules.length && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="fixed bottom-4 right-4 bg-green-500 text-white px-4 py-2 rounded-full shadow-lg flex items-center"
        >
          <CheckCircle className="w-5 h-5 mr-2" />
          ¡Módulos completados!
        </motion.div>
      )}
    </div>
  );
};

export default App;
