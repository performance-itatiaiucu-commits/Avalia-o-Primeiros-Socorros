import React, { useState, useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';

// --- Interfaces & Types ---
interface Question {
  q: string;
  options: string[];
  correct: number;
}

interface UserAnswer {
  question: string;
  userAnswer: string;
  correctAnswer: string;
  isCorrect: boolean;
  letterUser: string;
  letterCorrect: string;
}

// --- Data ---
const questionsData: Question[] = [
  { q: "Qual é a finalidade principal dos primeiros socorros?", options: ["Realizar cirurgias de emergência no local.", "Preservar a vida, promover a recuperação e evitar o agravamento da situação.", "Substituir o atendimento médico definitivo de forma permanente.", "Transportar a vítima rapidamente sem avaliar a cena."], correct: 1 },
  { q: "Qual é o primeiro passo ao se deparar com uma situação de emergência?", options: ["Iniciar compressões cardíacas imediatamente.", "Verificar se a cena está segura.", "Gritar por socorro sem olhar ao redor.", "Tentar mover a vítima para um lugar mais confortável."], correct: 1 },
  { q: "O que significa a sigla RARD no suporte básico de vida?", options: ["Respirar, Agir, Reanimar e Despachar.", "Reconhecimento, Ajuda, RCP e DEA.", "Rápido Atendimento e Remoção Direta.", "Reavaliar, Ajudar, Responder e Deitar."], correct: 1 },
  { q: "Como o socorrista deve verificar se a vítima está consciente?", options: ["Dando tapas no rosto da vítima.", "Através de estímulo verbal e alerta de inconsciência.", "Jogando água fria no rosto.", "Iniciando a RCP diretamente."], correct: 1 },
  { q: "Qual é a utilidade da Posição Lateral de Segurança (PLS)?", options: ["Facilitar a realização de massagem cardíaca.", "Impedir a queda da língua e evitar o risco de broncoaspiração.", "Estancar hemorragias nas pernas.", "Facilitar o transporte por apenas um socorrista."], correct: 1 },
  { q: "(SIM ou NÃO) Em caso de OVACE parcial (engasgo leve), o socorrista deve dar tapas nas costas da vítima?", options: ["Sim.", "Não, deve-se apenas estimular a tosse.", "Sim, mas apenas se a vítima for um bebê.", "Depende da idade da vítima."], correct: 1 },
  { q: "(SIM ou NÃO) É necessário ser um socorrista experiente para conseguir ajudar alguém em uma emergência?", options: ["Sim.", "Não, mas alguns conhecimentos e procedimentos fundamentais são essenciais.", "Sim, somente profissionais podem tocar na vítima.", "Não, qualquer ação, mesmo sem conhecimento, é válida."], correct: 1 },
  { q: "Qual deve ser o ritmo das compressões intermitentes na RCP em adultos?", options: ["60 a 80 bpm.", "100 a 120 bpm.", "150 a 200 bpm.", "O mais rápido que o socorrista conseguir."], correct: 1 },
  { q: "Quando o socorrista deve parar a manobra de RCP?", options: ["Assim que se sentir levemente cansado.", "Na chegada de socorro especializado ou se a cena se tornar insegura.", "Após exatamente 5 minutos, independente do resultado.", "Somente quando a polícia chegar."], correct: 1 },
  { q: "Qual é a definição de Parada Cardiorrespiratória (PCR)?", options: ["Ausência de movimentos respiratórios, mas com batimentos cardíacos presentes.", "Ausência de movimentos respiratórios e de batimentos cardíacos.", "Apenas quando a vítima sente dor no peito.", "Quando a vítima está dormindo profundamente."], correct: 1 },
  { q: "(SIM ou NÃO) Deve-se fazer um torniquete ou cortar o local da picada de um animal peçonhento para retirar o veneno?", options: ["Sim.", "Não.", "Sim, se estiver longe de um hospital.", "Sim, para aliviar a dor."], correct: 1 },
  { q: "Em caso de OVACE total (engasgo severo) com a vítima consciente, qual manobra deve ser aplicada?", options: ["Manobra de desobstrução (Heimlich).", "RCP imediata.", "Virar a vítima de cabeça para baixo.", "Oferecer água para ajudar a descer o objeto."], correct: 0 },
  { q: "(SIM ou NÃO) As lesões musculoesqueléticas representam, na maioria das vezes, uma ameaça imediata à vida?", options: ["Sim.", "Não, raramente representam ameaça imediata, a menos que haja perda significativa de sangue.", "Sim, pois 85% dos traumas são fatais.", "Sim, se a fratura for exposta."], correct: 1 },
  { q: "Qual é o procedimento correto ao tratar picadas de animais peçonhentos?", options: ["Lavar com água e sabão e manter o membro elevado, se possível.", "Passar pomadas ou pó de café no local.", "Oferecer cachaça para a vítima se acalmar.", "Espremer o local da picada para sair o veneno."], correct: 0 },
  { q: "No atendimento a um lactente em PCR, quais dedos devem ser usados para as compressões?", options: ["Apenas o polegar.", "Apenas dois dedos.", "A palma da mão aberta.", "O punho fechado."], correct: 1 },
  { q: "Na avaliação do trauma pelo protocolo XABCDE, o que a letra \"A\" representa?", options: ["Atendimento rápido.", "Abertura de vias aéreas com proteção da coluna cervical.", "Avaliação de hemorragias externas.", "Análise do ambiente."], correct: 1 },
  { q: "Qual é a direção correta para realizar uma imobilização de membro fraturado?", options: ["Do centro para as extremidades.", "Da região distal para a proximal.", "Apenas no local exato da dor.", "De cima para baixo, independente do membro."], correct: 1 },
  { q: "A partir de qual temperatura corporal é considerada a ocorrência de hipotermia?", options: ["Menor que 37ºC.", "Menor que 35ºC.", "Menor que 32ºC.", "Exatamente 36ºC."], correct: 1 },
  { q: "Qual é a principal diferença técnica entre a Parada Respiratória (PR) e a Parada Cardiorrespiratória (PCR)?", options: ["Na PR não há pulso, na PCR há pulso.", "Na PR há ausência de respiração, porém com presença de batimentos cardíacos; na PCR ambos estão ausentes.", "Não há diferença técnica, são sinônimos.", "A PR só ocorre em crianças e a PCR em adultos."], correct: 1 },
  { q: "Durante a movimentação de uma vítima para a prancha rígida com quatro socorristas, quem é responsável por comandar a contagem?", options: ["O socorrista que estiver nas pernas.", "O socorrista que controla a cervical (cabeça).", "O socorrista mais experiente, independente da posição.", "Qualquer pessoa que esteja ajudando no local."], correct: 1 }
];

// --- Styled Components Logic (Inline Styles Wrapper) ---
const styles = {
  container: {
    width: '100%',
    maxWidth: '800px',
    margin: '0 auto',
    padding: '20px',
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    position: 'relative' as const,
    zIndex: 1
  },
  header: {
    padding: '20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottom: '1px solid var(--glass-border)',
    background: 'rgba(15, 23, 42, 0.9)',
    position: 'sticky' as const,
    top: 0,
    zIndex: 50
  },
  logo: {
    height: '50px',
    objectFit: 'contain' as const
  },
  timer: {
    fontFamily: "'Space Grotesk', monospace",
    fontSize: '1.5rem',
    color: 'var(--violet)',
    background: 'rgba(99, 102, 241, 0.1)',
    padding: '5px 15px',
    borderRadius: '8px',
    border: '1px solid var(--violet)',
  },
  glassCard: {
    background: 'var(--glass)',
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
    border: '1px solid var(--glass-border)',
    borderRadius: '20px',
    padding: '2rem',
    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
    position: 'relative' as const,
    overflow: 'hidden',
    animation: 'fadeIn 0.5s ease-out'
  },
  input: {
    width: '100%',
    padding: '15px',
    background: 'rgba(0, 0, 0, 0.2)',
    border: '1px solid var(--glass-border)',
    borderRadius: '10px',
    color: 'white',
    fontSize: '1rem',
    marginBottom: '20px',
    outline: 'none',
    transition: 'border-color 0.3s'
  },
  btn: {
    background: 'rgba(6, 182, 212, 0.1)',
    color: 'var(--cyan)',
    border: '1px solid var(--cyan)',
    padding: '12px 24px',
    borderRadius: '12px',
    fontFamily: "'Space Grotesk', sans-serif",
    fontWeight: 700,
    fontSize: '1.1rem',
    cursor: 'pointer',
    width: '100%',
    textTransform: 'uppercase' as const,
    letterSpacing: '1px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '10px',
    marginTop: '20px',
    transition: 'all 0.3s'
  },
  optionCard: (selected: boolean) => ({
    background: selected ? 'rgba(6, 182, 212, 0.2)' : 'rgba(255,255,255,0.03)',
    border: `1px solid ${selected ? 'var(--cyan)' : 'var(--glass-border)'}`,
    padding: '20px',
    borderRadius: '12px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
    boxShadow: selected ? '0 0 15px rgba(6, 182, 212, 0.2)' : 'none',
    transition: 'all 0.2s'
  }),
  optionMarker: (selected: boolean) => ({
    width: '30px',
    height: '30px',
    borderRadius: '50%',
    border: `2px solid ${selected ? 'var(--cyan)' : 'var(--text-muted)'}`,
    background: selected ? 'var(--cyan)' : 'transparent',
    color: selected ? '#000' : 'var(--text-main)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    fontWeight: 'bold' as const
  }),
  progressBar: {
    height: '10px',
    background: 'rgba(255,255,255,0.1)',
    borderRadius: '5px',
    overflow: 'hidden',
    marginBottom: '30px'
  },
  progressFill: (percent: number) => ({
    height: '100%',
    background: 'var(--violet)',
    width: `${percent}%`,
    transition: 'width 0.5s ease',
    boxShadow: '0 0 10px var(--violet)'
  }),
  loadingOverlay: {
    position: 'fixed' as const,
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    background: 'rgba(15, 23, 42, 0.95)',
    zIndex: 100,
    display: 'flex',
    flexDirection: 'column' as const,
    alignItems: 'center',
    justifyContent: 'center',
    backdropFilter: 'blur(5px)'
  }
};

// --- Helper Components ---
const Loader = () => (
  <div style={{
    width: '48px',
    height: '48px',
    border: '5px solid var(--violet)',
    borderBottomColor: 'transparent',
    borderRadius: '50%',
    animation: 'rotation 1s linear infinite',
    marginBottom: '20px'
  }}>
    <style>{`@keyframes rotation { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
  </div>
);

// --- Main Application ---
const App = () => {
  const [screen, setScreen] = useState<'start' | 'quiz' | 'result'>('start');
  const [userInfo, setUserInfo] = useState({ name: '', id: '' });
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>([]);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30 * 60);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Timer Logic
  useEffect(() => {
    if (screen === 'quiz') {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            handleFinishQuiz();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [screen]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m < 10 ? '0' : ''}${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    if (userInfo.name.trim()) {
      setScreen('quiz');
    }
  };

  const handleNext = () => {
    if (selectedOption === null) return;

    const currentQ = questionsData[currentQIndex];
    const isCorrect = selectedOption === currentQ.correct;
    
    // Save Answer
    const newAnswer: UserAnswer = {
      question: currentQ.q,
      userAnswer: currentQ.options[selectedOption],
      correctAnswer: currentQ.options[currentQ.correct],
      isCorrect,
      letterUser: ['a','b','c','d'][selectedOption],
      letterCorrect: ['a','b','c','d'][currentQ.correct]
    };

    const newAnswers = [...userAnswers, newAnswer];
    setUserAnswers(newAnswers);
    
    if (isCorrect) setScore(s => s + 1);

    if (currentQIndex < questionsData.length - 1) {
      setCurrentQIndex(prev => prev + 1);
      setSelectedOption(null);
    } else {
      // Need to pass the latest state to finish because setState is async
      handleFinishQuiz(isCorrect ? score + 1 : score, newAnswers);
    }
  };

  const handleFinishQuiz = async (finalScore = score, finalAnswers = userAnswers) => {
    if (timerRef.current) clearInterval(timerRef.current);
    setIsSubmitting(true);

    const passed = finalScore >= 14;
    const percent = (finalScore / 20) * 100;
    const status = passed ? "APROVADO" : "REPROVADO";
    const date = new Date().toLocaleString('pt-BR');

    let detailsText = "";
    finalAnswers.forEach((ans, i) => {
        detailsText += `
${i+1}. ${ans.question}
RESPOSTA: (${ans.letterUser}) ${ans.userAnswer}
GABARITO: (${ans.letterCorrect}) ${ans.correctAnswer}
RESULTADO: ${ans.isCorrect ? 'CERTO' : 'ERRADO'}
-----------------------------------`;
    });

    const formData = new FormData();
    formData.append("_subject", `RESULTADO PROVA PRIMEIROS SOCORROS - ${userInfo.name} - ${finalScore}/20 - ${status}`);
    formData.append("_template", "table");
    formData.append("_captcha", "false");
    formData.append("Nome", userInfo.name);
    formData.append("ID/Setor", userInfo.id || "Não informado");
    formData.append("Nota", `${finalScore}/20`);
    formData.append("Porcentagem", `${percent}%`);
    formData.append("Status", status);
    formData.append("Data", date);
    formData.append("Detalhes da Prova", detailsText);
    formData.append("_replyto", "no-reply@performance.com");

    try {
      await fetch("https://formsubmit.co/ajax/seguranca.ita@performanceocupacional.med.br", {
        method: "POST",
        body: formData
      });
    } catch (error) {
      console.error("Erro de envio", error);
    } finally {
      setIsSubmitting(false);
      setScreen('result');
      if (passed) triggerConfetti();
    }
  };

  const triggerConfetti = () => {
    // @ts-ignore
    if (window.confetti) {
      const duration = 3000;
      const end = Date.now() + duration;
      const colors = ['#6366f1', '#06b6d4', '#84cc16'];

      (function frame() {
        // @ts-ignore
        window.confetti({
          particleCount: 3,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: colors
        });
        // @ts-ignore
        window.confetti({
          particleCount: 3,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: colors
        });

        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      }());
    }
  };

  // --- Render Views ---

  if (isSubmitting) {
    return (
      <div style={styles.loadingOverlay}>
        <Loader />
        <h3 style={{color: 'var(--violet)', fontFamily: 'Space Grotesk'}}>Enviando seus resultados...</h3>
        <p style={{color: 'var(--text-muted)'}}>Por favor, não feche a janela.</p>
      </div>
    );
  }

  return (
    <>
      <header style={styles.header}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <img 
            src="https://i.ibb.co.com/0jXbYkC/logo-performance-primeiros-socorros.png" 
            alt="Logo" 
            style={styles.logo}
            onError={(e) => e.currentTarget.src='https://cdn-icons-png.flaticon.com/512/2382/2382461.png'}
          />
        </div>
        {screen === 'quiz' && <div style={styles.timer}>{formatTime(timeLeft)}</div>}
      </header>

      <div style={styles.container}>
        {screen === 'start' && (
          <div style={styles.glassCard}>
            <div style={{textAlign: 'center', marginBottom: '30px'}}>
              <i className="fa-solid fa-house-medical fa-3x" style={{color: 'var(--violet)', marginBottom: '15px'}}></i>
              <h1 style={{color: 'var(--violet)', marginBottom: '10px', fontFamily: 'Space Grotesk'}}>Prova Teórica</h1>
              <h2 style={{color: 'var(--cyan)', fontFamily: 'Space Grotesk'}}>Primeiros Socorros</h2>
              <p style={{color: 'var(--text-muted)', marginTop: '10px'}}>Performance Ocupacional</p>
            </div>

            <form onSubmit={handleStart}>
              <div style={{marginBottom: '20px'}}>
                <label style={{display: 'block', marginBottom: '8px', color: 'var(--cyan)', fontWeight: 600}}>
                  <i className="fa-solid fa-user"></i> Nome Completo (Obrigatório)
                </label>
                <input 
                  type="text" 
                  required 
                  placeholder="Digite seu nome completo"
                  style={styles.input}
                  value={userInfo.name}
                  onChange={(e) => setUserInfo({...userInfo, name: e.target.value})}
                />
              </div>

              <div style={{marginBottom: '20px'}}>
                <label style={{display: 'block', marginBottom: '8px', color: 'var(--cyan)', fontWeight: 600}}>
                  <i className="fa-solid fa-id-card"></i> Matrícula ou Setor (Opcional)
                </label>
                <input 
                  type="text" 
                  placeholder="Ex: 12345 / Produção"
                  style={styles.input}
                  value={userInfo.id}
                  onChange={(e) => setUserInfo({...userInfo, id: e.target.value})}
                />
              </div>

              <div style={{background: 'rgba(132, 204, 22, 0.1)', padding: '15px', borderRadius: '10px', marginBottom: '25px', borderLeft: '3px solid var(--green)'}}>
                <p style={{fontSize: '0.9rem'}}><i className="fa-solid fa-clock"></i> <strong>Tempo:</strong> 30 minutos</p>
                <p style={{fontSize: '0.9rem'}}><i className="fa-solid fa-check-circle"></i> <strong>Aprovação:</strong> 70% (14 acertos)</p>
              </div>

              <button type="submit" style={styles.btn}>
                Iniciar Prova <i className="fa-solid fa-arrow-right"></i>
              </button>
            </form>
          </div>
        )}

        {screen === 'quiz' && (
          <div style={styles.glassCard}>
            <div style={{marginBottom: '30px'}}>
              <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '5px', fontSize: '0.9rem'}}>
                <span style={{color: 'var(--cyan)'}}>Questão {currentQIndex + 1}/20</span>
                <span style={{color: 'var(--violet)'}}>{Math.round(((currentQIndex)/questionsData.length)*100)}%</span>
              </div>
              <div style={styles.progressBar}>
                <div style={styles.progressFill(((currentQIndex)/questionsData.length)*100)}></div>
              </div>
            </div>

            <div>
              <h3 style={{fontSize: '1.4rem', marginBottom: '25px', lineHeight: '1.5', fontFamily: 'Space Grotesk'}}>
                {questionsData[currentQIndex].q}
              </h3>
              <div style={{display: 'grid', gap: '15px', marginBottom: '30px'}}>
                {questionsData[currentQIndex].options.map((opt, idx) => (
                  <div 
                    key={idx}
                    style={styles.optionCard(selectedOption === idx)}
                    onClick={() => setSelectedOption(idx)}
                  >
                    <div style={styles.optionMarker(selectedOption === idx)}>
                      {['A','B','C','D'][idx]}
                    </div>
                    <div>{opt}</div>
                  </div>
                ))}
              </div>
            </div>

            <button 
              style={{
                ...styles.btn, 
                opacity: selectedOption === null ? 0.5 : 1, 
                cursor: selectedOption === null ? 'not-allowed' : 'pointer'
              }} 
              disabled={selectedOption === null}
              onClick={handleNext}
            >
              {currentQIndex === questionsData.length - 1 ? 'Finalizar Prova' : 'Próxima'} 
              <i className={`fa-solid ${currentQIndex === questionsData.length - 1 ? 'fa-flag-checkered' : 'fa-chevron-right'}`}></i>
            </button>
          </div>
        )}

        {screen === 'result' && (
          <div style={styles.glassCard}>
            <div style={{textAlign: 'center', marginBottom: '30px', paddingBottom: '20px', borderBottom: '1px solid var(--glass-border)'}}>
              <div style={{
                width: '150px', height: '150px', borderRadius: '50%', 
                border: `4px solid ${score >= 14 ? 'var(--green)' : 'var(--red)'}`,
                margin: '0 auto 20px', display: 'flex', flexDirection: 'column',
                alignItems: 'center', justifyContent: 'center',
                background: 'radial-gradient(circle, rgba(99,102,241,0.2) 0%, transparent 70%)'
              }}>
                <span style={{fontSize: '3rem', fontWeight: 'bold', lineHeight: 1, fontFamily: 'Space Grotesk'}}>{score}/20</span>
                <span style={{fontSize: '0.9rem', color: 'var(--text-muted)'}}>{Math.round((score/20)*100)}%</span>
              </div>
              <h2 style={{
                fontSize: '2rem', fontWeight: 'bold', fontFamily: 'Space Grotesk', marginBottom: '10px',
                color: score >= 14 ? 'var(--green)' : 'var(--red)',
                textShadow: '0 0 20px currentColor'
              }}>
                {score >= 14 ? "APROVADO" : "REPROVADO"}
              </h2>
              <p style={{color: 'var(--text-muted)'}}>Resultado enviado com sucesso!</p>
            </div>

            <div style={{textAlign: 'left', marginBottom: '15px'}}>
              <h3 style={{color: 'var(--cyan)', borderBottom: '1px solid var(--glass-border)', paddingBottom: '10px'}}>
                <i className="fa-solid fa-list-check"></i> Detalhamento da Prova
              </h3>
            </div>

            <div style={{display: 'flex', flexDirection: 'column', gap: '15px', maxHeight: '500px', overflowY: 'auto', paddingRight: '10px'}}>
              {userAnswers.map((ans, idx) => (
                <div key={idx} style={{
                  background: 'rgba(0,0,0,0.2)', padding: '15px', borderRadius: '10px',
                  borderLeft: `4px solid ${ans.isCorrect ? 'var(--green)' : 'var(--red)'}`
                }}>
                  <div style={{fontWeight: 600, marginBottom: '8px'}}>
                    <i className={`fa-solid ${ans.isCorrect ? 'fa-circle-check' : 'fa-circle-xmark'}`} style={{color: ans.isCorrect ? 'var(--green)' : 'var(--red)', marginRight: '8px'}}></i>
                    Questão {idx + 1}: {ans.question}
                  </div>
                  <div style={{fontSize: '0.9rem', display: 'flex', flexDirection: 'column', gap: '4px'}}>
                    <span style={{color: 'var(--text-muted)'}}>Sua resposta: {ans.userAnswer}</span>
                    {!ans.isCorrect && <span style={{color: 'var(--green)', fontWeight: 600}}>Correta: {ans.correctAnswer}</span>}
                  </div>
                </div>
              ))}
            </div>

            <div style={{marginTop: '30px', textAlign: 'center', fontSize: '0.8rem', color: 'var(--text-muted)'}}>
              <i className="fa-solid fa-shield-halved"></i> Prova auditada e registrada automaticamente.
            </div>
          </div>
        )}
      </div>
    </>
  );
};

const root = createRoot(document.getElementById('root')!);
root.render(<App />);