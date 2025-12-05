import { useState, useEffect } from 'react'

const QUESTIONS = [
  {
    id: 1,
    title: "Com que frequência seu WiFi fica lento ou cai?",
    options: [
      { id: 'A', icon: '😡', text: 'Todos os dias, é insuportável' },
      { id: 'B', icon: '😤', text: 'Várias vezes por semana' },
      { id: 'C', icon: '😕', text: 'Algumas vezes por mês' },
      { id: 'D', icon: '🤔', text: 'Raramente, mas acontece' }
    ]
  },
  {
    id: 2,
    title: "Como está o sinal WiFi na sua casa?",
    options: [
      { id: 'A', icon: '😢', text: 'Muito fraco, sempre cai' },
      { id: 'B', icon: '😕', text: 'Fraco em alguns cômodos' },
      { id: 'C', icon: '😐', text: 'Razoável, mas poderia melhorar' },
      { id: 'D', icon: '📶', text: 'Não pega em lugares específicos' }
    ]
  },
  {
    id: 3,
    title: "Qual problema mais te incomoda no dia a dia?",
    options: [
      { id: 'A', icon: '📺', text: 'Netflix e YouTube travando' },
      { id: 'B', icon: '🎮', text: 'Jogos com lag horrível' },
      { id: 'C', icon: '💼', text: 'Reuniões online travando' },
      { id: 'D', icon: '📱', text: 'Internet lenta no celular' }
    ]
  },
  {
    id: 4,
    title: "Quantas pessoas usam o WiFi ao mesmo tempo?",
    options: [
      { id: 'A', icon: '👤', text: 'Moro sozinho(a)' },
      { id: 'B', icon: '👥', text: '2-3 pessoas' },
      { id: 'C', icon: '👨‍👩‍👧‍👦', text: '4-5 pessoas (família)' },
      { id: 'D', icon: '🏠', text: 'Mais de 5 pessoas' }
    ]
  },
  {
    id: 5,
    title: "Onde o sinal é mais fraco na sua casa?",
    options: [
      { id: 'A', icon: '🛏️', text: 'Nos quartos' },
      { id: 'B', icon: '🍳', text: 'Na cozinha/área de serviço' },
      { id: 'C', icon: '🚪', text: 'Nos cômodos mais distantes' },
      { id: 'D', icon: '🏡', text: 'Praticamente em toda casa!' }
    ]
  }
];

function App() {
  const [step, setStep] = useState('welcome'); // welcome, quiz, analyzing, result
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [progress, setProgress] = useState(0);
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisProgress, setAnalysisProgress] = useState(0);

  // Simulação de análise
  useEffect(() => {
    if (step === 'analyzing') {
      setAnalyzing(true);
      let currentProgress = 0;
      
      const interval = setInterval(() => {
        currentProgress += Math.random() * 15;
        if (currentProgress >= 100) {
          currentProgress = 100;
          clearInterval(interval);
          setTimeout(() => {
            setStep('result');
          }, 500);
        }
        setAnalysisProgress(Math.min(currentProgress, 100));
      }, 300);

      return () => clearInterval(interval);
    }
  }, [step]);

  const handleStart = () => {
    setStep('quiz');
    setProgress(0);
  };

  const handleAnswer = (optionId) => {
    const newAnswers = [...answers, { questionId: currentQuestion + 1, answer: optionId }];
    setAnswers(newAnswers);

    if (currentQuestion < QUESTIONS.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setProgress(((currentQuestion + 1) / QUESTIONS.length) * 100);
    } else {
      setProgress(100);
      setTimeout(() => {
        setStep('analyzing');
      }, 300);
    }
  };

  const handleWhatsApp = () => {
    const message = encodeURIComponent(
      '🔥 Olá! Vi que meu WiFi está com problemas e quero saber mais sobre o Repetidor WiFi!'
    );
    const phoneNumber = '5521965148347'; // WhatsApp configurado
    window.location.href = `https://wa.me/${phoneNumber}?text=${message}`;
  };

  // Welcome Screen
  if (step === 'welcome') {
    return (
      <div className="container welcome">
        <div className="welcome-content animate-fade-in">
          <div className="wifi-icon">📶</div>
          <h1 className="welcome-title">
            Seu WiFi está<br />
            <span className="highlight">realmente rápido?</span>
          </h1>
          <p className="welcome-subtitle">
            Faça um teste rápido e descubra se você está perdendo velocidade!
          </p>
          <button className="btn-primary pulse" onClick={handleStart}>
            Fazer Teste Grátis 🚀
          </button>
          <div className="trust-badges">
            <span>✓ Teste em 1 minuto</span>
            <span>✓ Sem cadastro</span>
            <span>✓ 100% Grátis</span>
          </div>
        </div>
      </div>
    );
  }

  // Quiz Screen
  if (step === 'quiz') {
    const question = QUESTIONS[currentQuestion];
    
    return (
      <div className="container">
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progress}%` }}></div>
        </div>
        
        <div className="quiz-content animate-slide-up">
          <div className="question-counter">
            Pergunta {currentQuestion + 1} de {QUESTIONS.length}
          </div>
          
          <h2 className="question-title">{question.title}</h2>
          
          <div className="options">
            {question.options.map((option) => (
              <button
                key={option.id}
                className="option-card"
                onClick={() => handleAnswer(option.id)}
              >
                <span className="option-icon">{option.icon}</span>
                <span className="option-letter">{option.id}</span>
                <span className="option-text">{option.text}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Analyzing Screen
  if (step === 'analyzing') {
    return (
      <div className="container analyzing">
        <div className="analyzing-content animate-fade-in">
          <div className="spinner">
            <div className="wifi-signal">
              <div className="wifi-bar"></div>
              <div className="wifi-bar"></div>
              <div className="wifi-bar"></div>
            </div>
          </div>
          
          <h2 className="analyzing-title">Analisando sua conexão...</h2>
          
          <div className="analysis-steps">
            <div className={`step ${analysisProgress > 20 ? 'active' : ''}`}>
              <span className="step-icon">🔍</span>
              <span>Verificando velocidade</span>
            </div>
            <div className={`step ${analysisProgress > 50 ? 'active' : ''}`}>
              <span className="step-icon">📊</span>
              <span>Analisando cobertura</span>
            </div>
            <div className={`step ${analysisProgress > 80 ? 'active' : ''}`}>
              <span className="step-icon">⚡</span>
              <span>Calculando perdas</span>
            </div>
          </div>
          
          <div className="progress-bar-analysis">
            <div className="progress-fill-analysis" style={{ width: `${analysisProgress}%` }}></div>
          </div>
          <div className="progress-text">{Math.round(analysisProgress)}%</div>
        </div>
      </div>
    );
  }

  // Result Screen
  if (step === 'result') {
    return (
      <div className="container result">
        <div className="result-content animate-fade-in">
          <div className="alert-icon">⚠️</div>
          
          <h2 className="result-title">
            Problemas<br />
            <span className="highlight-red">detectados!</span>
          </h2>
          
          <div className="result-stats">
            <div className="stat-card bad">
              <div className="stat-icon">📉</div>
              <div className="stat-value">37%</div>
              <div className="stat-label">Perda de sinal</div>
            </div>
            <div className="stat-card bad">
              <div className="stat-icon">🐌</div>
              <div className="stat-value">68%</div>
              <div className="stat-label">Abaixo do esperado</div>
            </div>
          </div>
          
          <div className="result-message">
            <p>😰 <strong>Sua conexão está muito abaixo do ideal!</strong></p>
            <p>Detectamos perda significativa de sinal e velocidade comprometida.</p>
          </div>
          
          <div className="solution-box">
            <div className="solution-badge">✨ SOLUÇÃO ENCONTRADA</div>
            <h3>Repetidor WiFi Pro</h3>
            <p>Amplie o sinal WiFi para todos os cômodos da sua casa!</p>
            
            <div className="benefits">
              <div className="benefit">✓ Cobertura até 200m²</div>
              <div className="benefit">✓ Fácil instalação</div>
              <div className="benefit">✓ Compatível com todos roteadores</div>
              <div className="benefit">✓ Garantia de 6 meses</div>
            </div>
          </div>
          
          <button className="btn-whatsapp pulse" onClick={handleWhatsApp}>
            <span className="whatsapp-icon">💬</span>
            Falar com Especialista
          </button>
          
          <div className="urgency">
            <span className="urgent-badge blink">🔥 OFERTA LIMITADA</span>
          </div>
        </div>
      </div>
    );
  }

  return null;
}

export default App

