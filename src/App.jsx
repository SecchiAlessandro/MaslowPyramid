import React, { useState } from 'react';

const questions = [
  // Physiological Needs - Work-Life Balance & Basic Wellbeing (6 questions)
  { id: 1, text: "My workload allows me to maintain a healthy sleep schedule.", level: "physiological" },
  { id: 2, text: "I have time during the workday to take proper breaks and eat well.", level: "physiological" },
  { id: 3, text: "My physical workspace (office/home setup) is comfortable and supports my health.", level: "physiological" },
  { id: 4, text: "I can manage my energy levels throughout the workday without feeling constantly drained.", level: "physiological" },
  { id: 5, text: "My work schedule allows me to maintain physical health through exercise or movement.", level: "physiological" },
  { id: 6, text: "I rarely feel so overwhelmed by work that it affects my basic daily routines.", level: "physiological" },
  
  // Safety Needs - Job Security & Psychological Safety (6 questions)
  { id: 7, text: "I feel confident about my job security in this organization.", level: "safety" },
  { id: 8, text: "My compensation and benefits adequately cover my financial needs.", level: "safety" },
  { id: 9, text: "I feel psychologically safe to express concerns or admit mistakes without fear of punishment.", level: "safety" },
  { id: 10, text: "My role and responsibilities are clearly defined, and I know what is expected of me.", level: "safety" },
  { id: 11, text: "The organization provides a stable environment without constant disruptive changes.", level: "safety" },
  { id: 12, text: "I trust that the company's leadership is making decisions that protect employees' interests.", level: "safety" },
  
  // Love & Belonging Needs - Team Connection & Inclusion (6 questions)
  { id: 13, text: "I feel genuinely welcomed and included by my team.", level: "belonging" },
  { id: 14, text: "I have meaningful relationships with colleagues beyond just work tasks.", level: "belonging" },
  { id: 15, text: "I feel comfortable sharing my ideas and opinions in team discussions.", level: "belonging" },
  { id: 16, text: "There is a strong sense of collaboration and mutual support within my team.", level: "belonging" },
  { id: 17, text: "I feel that I belong to a community at work that shares common goals.", level: "belonging" },
  { id: 18, text: "My manager and colleagues show genuine care about my wellbeing.", level: "belonging" },
  
  // Esteem Needs - Recognition & Respect (6 questions)
  { id: 19, text: "My contributions and achievements are regularly recognized and appreciated.", level: "esteem" },
  { id: 20, text: "I feel respected by my colleagues and my opinions are valued.", level: "esteem" },
  { id: 21, text: "I am confident in my professional skills and abilities to do my job well.", level: "esteem" },
  { id: 22, text: "I have autonomy and decision-making authority in my area of work.", level: "esteem" },
  { id: 23, text: "I receive constructive feedback that helps me grow professionally.", level: "esteem" },
  { id: 24, text: "I feel proud of the work I do and the impact it has on the organization.", level: "esteem" },
  
  // Self-Actualization Needs - Growth & Purpose (6 questions)
  { id: 25, text: "I have opportunities to learn new skills and develop professionally.", level: "selfActualization" },
  { id: 26, text: "My work aligns with my personal values and gives me a sense of purpose.", level: "selfActualization" },
  { id: 27, text: "I am challenged in ways that help me reach my full potential.", level: "selfActualization" },
  { id: 28, text: "I have the freedom to be creative and innovative in my role.", level: "selfActualization" },
  { id: 29, text: "I can see a clear path for career growth and advancement here.", level: "selfActualization" },
  { id: 30, text: "I feel that my work contributes to something meaningful beyond just business results.", level: "selfActualization" },
];

const levelInfo = {
  physiological: { 
    name: "Work-Life Balance", 
    color: "#E85D75",
    gradient: "url(#grad-physiological)",
    shortDesc: "Basic wellbeing & sustainable workload",
    details: "Sleep, Breaks, Workspace, Energy, Health, Balance"
  },
  safety: { 
    name: "Security", 
    color: "#F59E4D",
    gradient: "url(#grad-safety)",
    shortDesc: "Job security & psychological safety",
    details: "Job Stability, Compensation, Clear Expectations, Trust in Leadership"
  },
  belonging: { 
    name: "Team & Belonging", 
    color: "#C4A24D",
    gradient: "url(#grad-belonging)",
    shortDesc: "Team connection & inclusion",
    details: "Inclusion, Relationships, Collaboration, Community, Care"
  },
  esteem: { 
    name: "Recognition", 
    color: "#3DA399",
    gradient: "url(#grad-esteem)",
    shortDesc: "Recognition, respect & confidence",
    details: "Appreciation, Respect, Autonomy, Feedback, Pride"
  },
  selfActualization: { 
    name: "Growth & Purpose", 
    color: "#5B8BD4",
    gradient: "url(#grad-self)",
    shortDesc: "Professional growth & meaningful work",
    details: "Learning, Purpose, Challenge, Creativity, Career Path"
  },
};

const levelOrder = ["physiological", "safety", "belonging", "esteem", "selfActualization"];

// Pyramid Component with proper peak
const Pyramid = ({ results, hoveredLevel, setHoveredLevel, size = "large" }) => {
  const isLarge = size === "large";
  const width = isLarge ? 420 : 300;
  const height = isLarge ? 380 : 270;
  
  const centerX = width / 2;
  const peakY = 20;
  const baseY = height - 20;
  const totalHeight = baseY - peakY;
  const levelHeight = totalHeight / 5;
  
  const baseHalfWidth = (width - 60) / 2;
  const slope = baseHalfWidth / totalHeight;
  
  const getWidthAtY = (y) => {
    const distFromPeak = y - peakY;
    return distFromPeak * slope * 2;
  };

  return (
    <div className="flex flex-col items-center">
      <svg viewBox={`0 0 ${width} ${height}`} className={isLarge ? "w-full max-w-md" : "w-full max-w-xs"}>
        <defs>
          <linearGradient id="grad-physiological" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F06B7E" />
            <stop offset="100%" stopColor="#D44D62" />
          </linearGradient>
          <linearGradient id="grad-safety" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFAD5C" />
            <stop offset="100%" stopColor="#E8893D" />
          </linearGradient>
          <linearGradient id="grad-belonging" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#D4B25C" />
            <stop offset="100%" stopColor="#B8923D" />
          </linearGradient>
          <linearGradient id="grad-esteem" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4DB8AD" />
            <stop offset="100%" stopColor="#2D9085" />
          </linearGradient>
          <linearGradient id="grad-self" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6B9BE3" />
            <stop offset="100%" stopColor="#4A7BC5" />
          </linearGradient>
          <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="4" stdDeviation="6" floodOpacity="0.3"/>
          </filter>
        </defs>
        
        <g filter="url(#shadow)">
          {levelOrder.map((level, idx) => {
            const reverseIdx = 4 - idx;
            const topY = peakY + (reverseIdx * levelHeight);
            const bottomY = topY + levelHeight;
            
            if (reverseIdx === 0) {
              const bottomWidth = getWidthAtY(bottomY);
              const bottomLeft = centerX - bottomWidth / 2;
              const bottomRight = centerX + bottomWidth / 2;
              const points = `${centerX},${peakY} ${bottomRight},${bottomY} ${bottomLeft},${bottomY}`;
              const percentage = results ? Math.round(results[level].percentage) : 0;
              const opacity = results ? 0.6 + (results[level].percentage / 100) * 0.4 : 1;
              const isHovered = hoveredLevel === level;
              
              return (
                <g 
                  key={level}
                  onMouseEnter={() => setHoveredLevel && setHoveredLevel(level)}
                  onMouseLeave={() => setHoveredLevel && setHoveredLevel(null)}
                  className="cursor-pointer"
                >
                  <polygon
                    points={points}
                    fill={levelInfo[level].gradient}
                    opacity={opacity}
                    stroke={isHovered ? "white" : "rgba(255,255,255,0.3)"}
                    strokeWidth={isHovered ? 3 : 1}
                    className="transition-all duration-300"
                  />
                  <text
                    x={centerX}
                    y={topY + levelHeight * 0.45}
                    textAnchor="middle"
                    fill="white"
                    fontSize={isLarge ? 13 : 10}
                    fontWeight="600"
                    className="pointer-events-none"
                    style={{ textShadow: '0 2px 4px rgba(0,0,0,0.3)' }}
                  >
                    {levelInfo[level].name}
                  </text>
                  {results && (
                    <text
                      x={centerX}
                      y={topY + levelHeight * 0.75}
                      textAnchor="middle"
                      fill="white"
                      fontSize={isLarge ? 16 : 12}
                      fontWeight="bold"
                      className="pointer-events-none"
                      style={{ textShadow: '0 2px 4px rgba(0,0,0,0.3)' }}
                    >
                      {percentage}%
                    </text>
                  )}
                </g>
              );
            }
            
            const topWidth = getWidthAtY(topY);
            const bottomWidth = getWidthAtY(bottomY);
            const topLeft = centerX - topWidth / 2;
            const topRight = centerX + topWidth / 2;
            const bottomLeft = centerX - bottomWidth / 2;
            const bottomRight = centerX + bottomWidth / 2;
            const points = `${topLeft},${topY} ${topRight},${topY} ${bottomRight},${bottomY} ${bottomLeft},${bottomY}`;
            const percentage = results ? Math.round(results[level].percentage) : 0;
            const opacity = results ? 0.6 + (results[level].percentage / 100) * 0.4 : 1;
            const isHovered = hoveredLevel === level;
            
            return (
              <g 
                key={level}
                onMouseEnter={() => setHoveredLevel && setHoveredLevel(level)}
                onMouseLeave={() => setHoveredLevel && setHoveredLevel(null)}
                className="cursor-pointer"
              >
                <polygon
                  points={points}
                  fill={levelInfo[level].gradient}
                  opacity={opacity}
                  stroke={isHovered ? "white" : "rgba(255,255,255,0.3)"}
                  strokeWidth={isHovered ? 3 : 1}
                  className="transition-all duration-300"
                />
                <text
                  x={centerX}
                  y={topY + levelHeight * 0.4}
                  textAnchor="middle"
                  fill="white"
                  fontSize={isLarge ? 14 : 11}
                  fontWeight="600"
                  className="pointer-events-none"
                  style={{ textShadow: '0 2px 4px rgba(0,0,0,0.3)' }}
                >
                  {levelInfo[level].name}
                </text>
                {results && (
                  <text
                    x={centerX}
                    y={topY + levelHeight * 0.72}
                    textAnchor="middle"
                    fill="white"
                    fontSize={isLarge ? 18 : 13}
                    fontWeight="bold"
                    className="pointer-events-none"
                    style={{ textShadow: '0 2px 4px rgba(0,0,0,0.3)' }}
                  >
                    {percentage}%
                  </text>
                )}
              </g>
            );
          })}
        </g>
      </svg>
      
      {hoveredLevel && (
        <div 
          className="mt-6 p-4 rounded-2xl border-2 transition-all duration-200 w-full max-w-md backdrop-blur-sm"
          style={{ 
            backgroundColor: `${levelInfo[hoveredLevel].color}15`,
            borderColor: levelInfo[hoveredLevel].color,
            boxShadow: `0 4px 20px ${levelInfo[hoveredLevel].color}30`
          }}
        >
          <div className="flex items-center gap-3 mb-2">
            <div 
              className="w-4 h-4 rounded-full"
              style={{ backgroundColor: levelInfo[hoveredLevel].color }}
            ></div>
            <h3 className="text-white font-bold text-lg">{levelInfo[hoveredLevel].name}</h3>
          </div>
          <p className="text-white/60 text-sm italic mb-2">{levelInfo[hoveredLevel].shortDesc}</p>
          <p className="text-white/90 text-sm">{levelInfo[hoveredLevel].details}</p>
        </div>
      )}
      
      {!hoveredLevel && (
        <p className="mt-6 text-white/40 text-sm">Hover over a level to see details</p>
      )}
    </div>
  );
};

export default function App() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [userName, setUserName] = useState("");
  const [hoveredLevel, setHoveredLevel] = useState(null);
  const [teamResults, setTeamResults] = useState([]);
  const [view, setView] = useState('welcome');
  const [selectedMember, setSelectedMember] = useState(null);

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setUserName("");
    setHoveredLevel(null);
  };

  const startNewAssessment = () => {
    resetQuiz();
    setSelectedMember(null);
    setView('welcome');
  };

  const handleAnswer = (value) => {
    setAnswers({ ...answers, [questions[currentQuestion].id]: value });
    if (currentQuestion < questions.length - 1) {
      setTimeout(() => setCurrentQuestion(currentQuestion + 1), 200);
    }
  };

  const calculateResults = (answerSet = answers) => {
    const results = {};
    levelOrder.forEach(level => {
      const levelQuestions = questions.filter(q => q.level === level);
      const levelAnswers = levelQuestions.map(q => answerSet[q.id] || 0);
      const sum = levelAnswers.reduce((a, b) => a + b, 0);
      const percentage = (sum / (levelQuestions.length * 5)) * 100;
      results[level] = { sum, percentage, count: levelQuestions.length };
    });
    return results;
  };

  const saveTeamMemberResult = () => {
    const results = calculateResults();
    const newMember = {
      name: userName,
      results: results,
      timestamp: new Date().toISOString(),
      id: Date.now()
    };
    setTeamResults([...teamResults, newMember]);
  };

  const deleteMember = (memberId) => {
    setTeamResults(teamResults.filter(m => m.id !== memberId));
  };

  const getOverallAnalysis = (results) => {
    const lowestLevel = levelOrder.find(level => results[level].percentage < 60);
    const highestLevel = levelOrder.reduce((max, level) => 
      results[level].percentage > results[max].percentage ? level : max, levelOrder[0]);
    
    if (lowestLevel) {
      return `Primary focus area is ${levelInfo[lowestLevel].name}. Strengthening this foundation will help unlock higher-level workplace needs and overall job satisfaction.`;
    } else if (results.selfActualization.percentage >= 80) {
      return "Excellent! Strong fulfillment across all workplace needs, with particularly high growth and purpose. This indicates a highly engaged and motivated team member.";
    } else {
      return `Solid foundation established. Continue strengthening ${levelInfo[highestLevel].name === "Growth & Purpose" ? "growth opportunities" : levelInfo[highestLevel].name} for even greater engagement.`;
    }
  };

  const exportMemberToPDF = (member) => {
    const results = member.results;
    const overallScore = Math.round(levelOrder.reduce((sum, level) => sum + results[level].percentage, 0) / 5);
    const strongest = levelInfo[levelOrder.reduce((max, level) => results[level].percentage > results[max].percentage ? level : max, levelOrder[0])].name;
    const focus = levelInfo[levelOrder.reduce((min, level) => results[level].percentage < results[min].percentage ? level : min, levelOrder[0])].name;
    
    const htmlContent = `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Workplace Needs Assessment - ${member.name}</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: 'Segoe UI', Tahoma, sans-serif; padding: 40px; background: linear-gradient(135deg, #1e1b4b 0%, #4c1d95 50%, #1e1b4b 100%); color: white; min-height: 100vh; }
    .container { max-width: 800px; margin: 0 auto; background: rgba(255,255,255,0.1); border-radius: 24px; padding: 40px; backdrop-filter: blur(10px); }
    .header { text-align: center; margin-bottom: 30px; }
    .header h1 { font-size: 28px; margin-bottom: 8px; }
    .header p { opacity: 0.7; font-size: 14px; }
    .pyramid-section { text-align: center; margin: 30px 0; }
    .scores-section { margin: 30px 0; }
    .scores-section h2 { font-size: 18px; margin-bottom: 15px; }
    .score-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
    .score-card { background: rgba(255,255,255,0.1); border-radius: 12px; padding: 15px; border-left: 4px solid; }
    .score-card h3 { font-size: 13px; margin-bottom: 8px; opacity: 0.8; }
    .score-card .pct { font-size: 28px; font-weight: 700; }
    .score-card .status { font-size: 11px; margin-top: 4px; padding: 3px 10px; border-radius: 12px; display: inline-block; }
    .progress-bg { height: 6px; background: rgba(255,255,255,0.2); border-radius: 3px; margin-top: 10px; }
    .progress-fill { height: 100%; border-radius: 3px; }
    .analysis { background: rgba(255,255,255,0.15); padding: 20px; border-radius: 16px; margin: 25px 0; }
    .analysis h2 { font-size: 16px; margin-bottom: 10px; }
    .analysis p { line-height: 1.6; font-size: 14px; opacity: 0.9; }
    .summary-row { display: flex; gap: 12px; margin-top: 25px; }
    .summary-box { flex: 1; background: rgba(255,255,255,0.1); padding: 15px; border-radius: 12px; text-align: center; }
    .summary-box .label { font-size: 11px; opacity: 0.6; margin-bottom: 4px; }
    .summary-box .value { font-size: 18px; font-weight: 700; }
    .footer { margin-top: 30px; text-align: center; opacity: 0.5; font-size: 11px; }
    @media print { body { padding: 20px; -webkit-print-color-adjust: exact; print-color-adjust: exact; } }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>🔺 Workplace Needs Assessment</h1>
      <p>Results for <strong>${member.name}</strong> • ${new Date(member.timestamp).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
    </div>
    <div class="pyramid-section">
      <svg viewBox="0 0 400 340" style="max-width: 350px; margin: 0 auto; display: block;">
        <defs>
          <linearGradient id="g1" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#F06B7E"/><stop offset="100%" stop-color="#D44D62"/></linearGradient>
          <linearGradient id="g2" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#FFAD5C"/><stop offset="100%" stop-color="#E8893D"/></linearGradient>
          <linearGradient id="g3" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#D4B25C"/><stop offset="100%" stop-color="#B8923D"/></linearGradient>
          <linearGradient id="g4" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#4DB8AD"/><stop offset="100%" stop-color="#2D9085"/></linearGradient>
          <linearGradient id="g5" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#6B9BE3"/><stop offset="100%" stop-color="#4A7BC5"/></linearGradient>
        </defs>
        ${(() => {
          const centerX = 200;
          const peakY = 15;
          const baseY = 320;
          const totalHeight = baseY - peakY;
          const levelHeight = totalHeight / 5;
          const baseHalfWidth = 170;
          const slope = baseHalfWidth / totalHeight;
          const getWidthAtY = (y) => (y - peakY) * slope * 2;
          const gradients = ['g5', 'g4', 'g3', 'g2', 'g1'];
          return levelOrder.map((level, idx) => {
            const reverseIdx = 4 - idx;
            const topY = peakY + (reverseIdx * levelHeight);
            const bottomY = topY + levelHeight;
            const percentage = Math.round(results[level].percentage);
            const opacity = 0.6 + (results[level].percentage / 100) * 0.4;
            if (reverseIdx === 0) {
              const bottomWidth = getWidthAtY(bottomY);
              const points = `${centerX},${peakY} ${centerX + bottomWidth/2},${bottomY} ${centerX - bottomWidth/2},${bottomY}`;
              return `<polygon points="${points}" fill="url(#${gradients[reverseIdx]})" opacity="${opacity}" stroke="rgba(255,255,255,0.3)" stroke-width="1"/>
                <text x="${centerX}" y="${topY + levelHeight * 0.5}" text-anchor="middle" fill="white" font-size="11" font-weight="600">${levelInfo[level].name}</text>
                <text x="${centerX}" y="${topY + levelHeight * 0.78}" text-anchor="middle" fill="white" font-size="14" font-weight="bold">${percentage}%</text>`;
            }
            const topWidth = getWidthAtY(topY);
            const bottomWidth = getWidthAtY(bottomY);
            const points = `${centerX - topWidth/2},${topY} ${centerX + topWidth/2},${topY} ${centerX + bottomWidth/2},${bottomY} ${centerX - bottomWidth/2},${bottomY}`;
            return `<polygon points="${points}" fill="url(#${gradients[reverseIdx]})" opacity="${opacity}" stroke="rgba(255,255,255,0.3)" stroke-width="1"/>
              <text x="${centerX}" y="${topY + levelHeight * 0.42}" text-anchor="middle" fill="white" font-size="12" font-weight="600">${levelInfo[level].name}</text>
              <text x="${centerX}" y="${topY + levelHeight * 0.72}" text-anchor="middle" fill="white" font-size="15" font-weight="bold">${percentage}%</text>`;
          }).join('\n        ');
        })()}
      </svg>
    </div>
    <div class="scores-section">
      <h2>Detailed Breakdown</h2>
      <div class="score-grid">
        ${levelOrder.map(level => {
          const pct = Math.round(results[level].percentage);
          const status = pct >= 80 ? "✓ Fulfilled" : pct >= 60 ? "◐ Moderate" : "⚠ Needs Focus";
          const statusBg = pct >= 80 ? "rgba(34,197,94,0.3)" : pct >= 60 ? "rgba(234,179,8,0.3)" : "rgba(239,68,68,0.3)";
          return `<div class="score-card" style="border-left-color: ${levelInfo[level].color}">
          <h3>${levelInfo[level].name}</h3>
          <div class="pct" style="color: ${levelInfo[level].color}">${pct}%</div>
          <div class="status" style="background: ${statusBg}">${status}</div>
          <div class="progress-bg"><div class="progress-fill" style="width: ${pct}%; background: ${levelInfo[level].color}"></div></div>
        </div>`;
        }).join('\n        ')}
      </div>
    </div>
    <div class="analysis">
      <h2>📊 Analysis</h2>
      <p>${getOverallAnalysis(results)}</p>
    </div>
    <div class="summary-row">
      <div class="summary-box"><div class="label">Overall Score</div><div class="value">${overallScore}%</div></div>
      <div class="summary-box"><div class="label">Strongest Area</div><div class="value">${strongest}</div></div>
      <div class="summary-box"><div class="label">Focus Area</div><div class="value">${focus}</div></div>
    </div>
    <div class="footer"><p>Workplace Needs Assessment based on Maslow's Hierarchy of Needs</p></div>
  </div>
</body>
</html>`;

    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Workplace_Assessment_${member.name.replace(/\s+/g, '_')}.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const progress = ((currentQuestion + 1) / questions.length) * 100;
  const currentLevel = questions[currentQuestion]?.level;
  const allAnswered = Object.keys(answers).length === questions.length;

  // Welcome Screen
  if (view === 'welcome') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-900 to-indigo-950 flex items-center justify-center p-4">
        <div className="max-w-xl w-full">
          <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/20">
            <div className="text-center mb-8">
              <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center shadow-lg shadow-purple-500/30">
                <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h1 className="text-3xl font-bold text-white mb-2">Workplace Needs Assessment</h1>
              <p className="text-purple-200/80">Discover your team's workplace satisfaction pyramid</p>
            </div>
            
            <div className="space-y-3 mb-8">
              {[
                { num: "30", text: "Work-focused questions" },
                { num: "5", text: "Workplace need levels" },
                { num: "~5", text: "Minutes to complete" }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-white/70">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-sm font-bold text-purple-300">{item.num}</div>
                  <span>{item.text}</span>
                </div>
              ))}
            </div>

            <div className="mb-6">
              <label className="block text-purple-200/80 text-sm mb-2 font-medium">Enter your name</label>
              <input
                type="text"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                placeholder="Your name..."
                className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
              />
            </div>

            <button
              onClick={() => {
                if (userName.trim()) {
                  setCurrentQuestion(0);
                  setAnswers({});
                  setView('quiz');
                }
              }}
              disabled={!userName.trim()}
              className="w-full py-4 bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold rounded-xl hover:from-indigo-600 hover:to-purple-600 transition-all disabled:opacity-40 disabled:cursor-not-allowed shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40"
            >
              Start Assessment
            </button>

            {teamResults.length > 0 && (
              <button
                onClick={() => setView('comparison')}
                className="w-full mt-4 py-3.5 bg-white/5 text-white font-medium rounded-xl hover:bg-white/10 transition-all border border-white/10"
              >
                View Team Comparison ({teamResults.length} members)
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Individual Member Results View
  if (view === 'memberResults' && selectedMember) {
    const results = selectedMember.results;
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-900 to-indigo-950 p-4 py-8">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <button
                onClick={() => {
                  setSelectedMember(null);
                  setView('comparison');
                }}
                className="text-white/50 hover:text-white mb-2 flex items-center gap-1 transition-colors"
              >
                ← Back to Team Comparison
              </button>
              <h1 className="text-3xl font-bold text-white mb-1">{selectedMember.name}'s Results</h1>
              <p className="text-purple-200/70">
                Completed on {new Date(selectedMember.timestamp).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => exportMemberToPDF(selectedMember)}
                className="px-4 py-2 bg-white/10 text-white rounded-lg hover:bg-white/15 transition-all border border-white/10 flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Download
              </button>
              <button
                onClick={() => {
                  if (confirm(`Remove ${selectedMember.name} from team results?`)) {
                    deleteMember(selectedMember.id);
                    setSelectedMember(null);
                    setView('comparison');
                  }
                }}
                className="px-4 py-2 bg-red-500/10 text-red-300 rounded-lg hover:bg-red-500/20 transition-all border border-red-500/20"
              >
                Remove
              </button>
            </div>
          </div>

          {/* Pyramid Visualization */}
          <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/10 mb-8">
            <h2 className="text-xl font-semibold text-white mb-4 text-center">Workplace Needs Pyramid</h2>
            <Pyramid 
              results={results} 
              hoveredLevel={hoveredLevel} 
              setHoveredLevel={setHoveredLevel}
              size="large"
            />
          </div>

          {/* Detailed Scores */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            {levelOrder.map(level => {
              const percentage = results[level].percentage;
              const status = percentage >= 80 ? "Fulfilled" : percentage >= 60 ? "Moderate" : "Needs Focus";
              const statusColor = percentage >= 80 ? "text-green-400" : percentage >= 60 ? "text-yellow-400" : "text-red-400";
              const statusBg = percentage >= 80 ? "bg-green-500/20" : percentage >= 60 ? "bg-yellow-500/20" : "bg-red-500/20";
              
              return (
                <div key={level} className="bg-white/10 backdrop-blur-xl rounded-2xl p-5 border border-white/10">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: levelInfo[level].color }}></div>
                    <span className="text-white/80 font-medium">{levelInfo[level].name}</span>
                  </div>
                  <div className="flex items-end justify-between mb-3">
                    <span className="text-4xl font-bold text-white">{Math.round(percentage)}%</span>
                    <span className={`text-xs font-semibold px-3 py-1.5 rounded-lg ${statusColor} ${statusBg}`}>{status}</span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${percentage}%`,
                        background: `linear-gradient(90deg, ${levelInfo[level].color}90, ${levelInfo[level].color})`,
                      }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Analysis */}
          <div className="bg-gradient-to-r from-indigo-500/15 to-purple-500/15 backdrop-blur-xl rounded-3xl p-6 border border-indigo-500/20">
            <h2 className="text-xl font-semibold text-white mb-4">Analysis</h2>
            <p className="text-purple-200/90 leading-relaxed text-lg">{getOverallAnalysis(results)}</p>
            
            <div className="mt-6 grid sm:grid-cols-3 gap-4">
              <div className="bg-white/10 rounded-xl p-4 text-center">
                <p className="text-white/40 text-sm mb-1">Overall Score</p>
                <p className="text-3xl font-bold text-white">
                  {Math.round(levelOrder.reduce((sum, level) => sum + results[level].percentage, 0) / 5)}%
                </p>
              </div>
              <div className="bg-white/10 rounded-xl p-4 text-center">
                <p className="text-white/40 text-sm mb-1">Strongest Area</p>
                <p className="text-white font-semibold">
                  {levelInfo[levelOrder.reduce((max, level) => 
                    results[level].percentage > results[max].percentage ? level : max, levelOrder[0])].name}
                </p>
              </div>
              <div className="bg-white/10 rounded-xl p-4 text-center">
                <p className="text-white/40 text-sm mb-1">Focus Area</p>
                <p className="text-white font-semibold">
                  {levelInfo[levelOrder.reduce((min, level) => 
                    results[level].percentage < results[min].percentage ? level : min, levelOrder[0])].name}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Team Comparison View
  if (view === 'comparison') {
    const teamAverage = {};
    levelOrder.forEach(level => {
      const avg = teamResults.length > 0 
        ? teamResults.reduce((sum, member) => sum + member.results[level].percentage, 0) / teamResults.length
        : 0;
      teamAverage[level] = { percentage: avg };
    });

    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-900 to-indigo-950 p-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">Team Comparison</h1>
              <p className="text-purple-200/70">{teamResults.length} team member{teamResults.length !== 1 ? 's' : ''} assessed</p>
            </div>
            <button
              onClick={startNewAssessment}
              className="px-6 py-2.5 bg-white/10 text-white rounded-xl hover:bg-white/15 transition-all border border-white/10"
            >
              ← Back
            </button>
          </div>

          {teamResults.length === 0 ? (
            <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-12 border border-white/10 text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-white/10 rounded-2xl flex items-center justify-center">
                <svg className="w-8 h-8 text-white/50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h2 className="text-xl font-semibold text-white mb-2">No team members yet</h2>
              <p className="text-white/50 mb-6">Complete assessments and add them to the team to see comparisons</p>
              <button
                onClick={startNewAssessment}
                className="px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold rounded-xl hover:from-indigo-600 hover:to-purple-600 transition-all"
              >
                Start First Assessment
              </button>
            </div>
          ) : (
            <>
              {/* Team Average Pyramid */}
              <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/10 mb-8">
                <h2 className="text-xl font-semibold text-white mb-6 text-center">Team Average Pyramid</h2>
                <Pyramid 
                  results={teamAverage} 
                  hoveredLevel={hoveredLevel} 
                  setHoveredLevel={setHoveredLevel}
                  size="large"
                />
              </div>

              {/* Team Members Cards */}
              <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/10 mb-8">
                <h2 className="text-xl font-semibold text-white mb-6">Team Members</h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {teamResults.map((member) => {
                    const overall = Math.round(levelOrder.reduce((sum, level) => sum + member.results[level].percentage, 0) / 5);
                    return (
                      <div
                        key={member.id}
                        onClick={() => {
                          setSelectedMember(member);
                          setView('memberResults');
                        }}
                        className="bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 rounded-2xl p-5 cursor-pointer transition-all group"
                      >
                        <div className="flex items-center gap-3 mb-4">
                          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-lg shadow-lg">
                            {member.name.charAt(0).toUpperCase()}
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="text-white font-semibold group-hover:text-purple-300 transition-colors truncate">{member.name}</h3>
                            <p className="text-white/40 text-xs">
                              {new Date(member.timestamp).toLocaleDateString()}
                            </p>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-bold text-white">{overall}%</div>
                            <div className="text-white/40 text-xs">Overall</div>
                          </div>
                        </div>
                        
                        {/* Mini scores */}
                        <div className="flex gap-1">
                          {levelOrder.map(level => {
                            const pct = member.results[level].percentage;
                            return (
                              <div 
                                key={level} 
                                className="flex-1 h-2 rounded-full overflow-hidden bg-white/10"
                                title={`${levelInfo[level].name}: ${Math.round(pct)}%`}
                              >
                                <div
                                  className="h-full rounded-full"
                                  style={{
                                    width: `${pct}%`,
                                    backgroundColor: levelInfo[level].color,
                                  }}
                                ></div>
                              </div>
                            );
                          })}
                        </div>
                        
                        <div className="mt-3 flex items-center justify-between">
                          <span className="text-white/40 text-xs">Click to view details</span>
                          <svg className="w-4 h-4 text-white/30 group-hover:text-white/60 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Detailed Comparison Table */}
              <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/10 mb-8 overflow-hidden">
                <h2 className="text-xl font-semibold text-white mb-6">Detailed Comparison</h2>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-white/10">
                        <th className="text-left text-white/50 py-3 px-4 font-medium">Member</th>
                        {levelOrder.map(level => (
                          <th key={level} className="text-center py-3 px-2">
                            <div className="flex flex-col items-center gap-1">
                              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: levelInfo[level].color }}></div>
                              <span className="text-white/50 text-xs font-medium">{levelInfo[level].name.split(' ')[0]}</span>
                            </div>
                          </th>
                        ))}
                        <th className="text-center text-white/50 py-3 px-4 font-medium">Overall</th>
                      </tr>
                    </thead>
                    <tbody>
                      {teamResults.map((member) => {
                        const overall = Math.round(levelOrder.reduce((sum, level) => sum + member.results[level].percentage, 0) / 5);
                        return (
                          <tr 
                            key={member.id} 
                            className="border-b border-white/5 hover:bg-white/5 transition-colors cursor-pointer"
                            onClick={() => {
                              setSelectedMember(member);
                              setView('memberResults');
                            }}
                          >
                            <td className="py-4 px-4">
                              <div className="flex items-center gap-3">
                                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white font-semibold text-sm shadow-lg">
                                  {member.name.charAt(0).toUpperCase()}
                                </div>
                                <span className="text-white font-medium">{member.name}</span>
                              </div>
                            </td>
                            {levelOrder.map(level => {
                              const pct = Math.round(member.results[level].percentage);
                              const bgOpacity = pct >= 80 ? 'bg-green-500/20' : pct >= 60 ? 'bg-yellow-500/20' : 'bg-red-500/20';
                              return (
                                <td key={level} className="py-4 px-2 text-center">
                                  <span className={`px-3 py-1.5 rounded-lg text-white text-sm font-medium ${bgOpacity}`}>
                                    {pct}%
                                  </span>
                                </td>
                              );
                            })}
                            <td className="py-4 px-4 text-center">
                              <span className="text-white font-bold text-lg">{overall}%</span>
                            </td>
                          </tr>
                        );
                      })}
                      <tr className="bg-white/5">
                        <td className="py-4 px-4 text-white font-semibold">Team Average</td>
                        {levelOrder.map(level => (
                          <td key={level} className="py-4 px-2 text-center">
                            <span className="text-white font-semibold">{Math.round(teamAverage[level].percentage)}%</span>
                          </td>
                        ))}
                        <td className="py-4 px-4 text-center">
                          <span className="text-white font-bold text-lg">
                            {Math.round(levelOrder.reduce((sum, level) => sum + teamAverage[level].percentage, 0) / 5)}%
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Bar Chart Comparison */}
              <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/10">
                <h2 className="text-xl font-semibold text-white mb-6">Visual Comparison</h2>
                <div className="space-y-6">
                  {levelOrder.map(level => (
                    <div key={level} className="space-y-2">
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: levelInfo[level].color }}></div>
                        <span className="text-white font-medium">{levelInfo[level].name}</span>
                      </div>
                      <div className="space-y-2">
                        {teamResults.map(member => (
                          <div key={member.id} className="flex items-center gap-3">
                            <span className="text-white/50 text-sm w-28 truncate">{member.name}</span>
                            <div className="flex-1 h-7 bg-white/5 rounded-lg overflow-hidden">
                              <div
                                className="h-full rounded-lg flex items-center justify-end pr-3"
                                style={{
                                  width: `${Math.max(member.results[level].percentage, 8)}%`,
                                  background: `linear-gradient(90deg, ${levelInfo[level].color}90, ${levelInfo[level].color})`,
                                }}
                              >
                                <span className="text-white text-xs font-semibold drop-shadow">
                                  {Math.round(member.results[level].percentage)}%
                                </span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* Actions */}
          <div className="mt-8 flex justify-center gap-4 flex-wrap">
            {teamResults.length > 0 && (
              <button
                onClick={() => {
                  if (confirm('Are you sure you want to clear all team data?')) {
                    setTeamResults([]);
                  }
                }}
                className="px-6 py-3 bg-red-500/10 text-red-300 rounded-xl hover:bg-red-500/20 transition-all border border-red-500/20"
              >
                Clear All Data
              </button>
            )}
            <button
              onClick={startNewAssessment}
              className="px-8 py-3 bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold rounded-xl hover:from-indigo-600 hover:to-purple-600 transition-all shadow-lg shadow-purple-500/25"
            >
              Add Another Member
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Results Screen (after completing quiz)
  if (view === 'results') {
    const results = calculateResults();
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-900 to-indigo-950 p-4 py-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">{userName}'s Results</h1>
            <p className="text-purple-200/70">Your workplace needs assessment</p>
          </div>

          {/* Pyramid Visualization */}
          <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/10 mb-8">
            <h2 className="text-xl font-semibold text-white mb-4 text-center">Your Workplace Needs Pyramid</h2>
            <Pyramid 
              results={results} 
              hoveredLevel={hoveredLevel} 
              setHoveredLevel={setHoveredLevel}
              size="large"
            />
          </div>

          {/* Detailed Scores */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            {levelOrder.map(level => {
              const percentage = results[level].percentage;
              const status = percentage >= 80 ? "Fulfilled" : percentage >= 60 ? "Moderate" : "Needs Focus";
              const statusColor = percentage >= 80 ? "text-green-400" : percentage >= 60 ? "text-yellow-400" : "text-red-400";
              const statusBg = percentage >= 80 ? "bg-green-500/20" : percentage >= 60 ? "bg-yellow-500/20" : "bg-red-500/20";
              
              return (
                <div key={level} className="bg-white/10 backdrop-blur-xl rounded-2xl p-5 border border-white/10 hover:border-white/20 transition-all">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: levelInfo[level].color }}></div>
                    <span className="text-white/80 font-medium">{levelInfo[level].name}</span>
                  </div>
                  <div className="flex items-end justify-between mb-3">
                    <span className="text-4xl font-bold text-white">{Math.round(percentage)}%</span>
                    <span className={`text-xs font-semibold px-3 py-1.5 rounded-lg ${statusColor} ${statusBg}`}>{status}</span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-1000 ease-out"
                      style={{
                        width: `${percentage}%`,
                        background: `linear-gradient(90deg, ${levelInfo[level].color}90, ${levelInfo[level].color})`,
                      }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Analysis */}
          <div className="bg-gradient-to-r from-indigo-500/15 to-purple-500/15 backdrop-blur-xl rounded-3xl p-6 border border-indigo-500/20 mb-8">
            <h2 className="text-xl font-semibold text-white mb-4">Your Analysis</h2>
            <p className="text-purple-200/90 leading-relaxed text-lg">{getOverallAnalysis(results)}</p>
            
            <div className="mt-6 grid sm:grid-cols-3 gap-4">
              <div className="bg-white/10 rounded-xl p-4 text-center">
                <p className="text-white/40 text-sm mb-1">Overall Score</p>
                <p className="text-3xl font-bold text-white">
                  {Math.round(levelOrder.reduce((sum, level) => sum + results[level].percentage, 0) / 5)}%
                </p>
              </div>
              <div className="bg-white/10 rounded-xl p-4 text-center">
                <p className="text-white/40 text-sm mb-1">Strongest Area</p>
                <p className="text-white font-semibold">
                  {levelInfo[levelOrder.reduce((max, level) => 
                    results[level].percentage > results[max].percentage ? level : max, levelOrder[0])].name}
                </p>
              </div>
              <div className="bg-white/10 rounded-xl p-4 text-center">
                <p className="text-white/40 text-sm mb-1">Focus Area</p>
                <p className="text-white font-semibold">
                  {levelInfo[levelOrder.reduce((min, level) => 
                    results[level].percentage < results[min].percentage ? level : min, levelOrder[0])].name}
                </p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => exportMemberToPDF({ name: userName, results, timestamp: new Date().toISOString() })}
              className="px-6 py-3 bg-white/10 text-white font-medium rounded-xl hover:bg-white/15 transition-all border border-white/10 flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Download Report
            </button>
            <button
              onClick={() => {
                saveTeamMemberResult();
                setView('comparison');
              }}
              className="px-6 py-3 bg-emerald-500/15 text-emerald-300 font-medium rounded-xl hover:bg-emerald-500/25 transition-all border border-emerald-500/20 flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              Add to Team & Compare
            </button>
            <button
              onClick={startNewAssessment}
              className="px-8 py-3 bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold rounded-xl hover:from-indigo-600 hover:to-purple-600 transition-all shadow-lg shadow-purple-500/25"
            >
              New Assessment
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Quiz Screen
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-900 to-indigo-950 flex flex-col">
      {/* Progress Header */}
      <div className="p-4 border-b border-white/10">
        <div className="max-w-2xl mx-auto">
          <div className="flex justify-between items-center mb-2">
            <span className="text-white/50 text-sm">Question {currentQuestion + 1} of {questions.length}</span>
            <span className="text-white/50 text-sm">{Math.round(progress)}% Complete</span>
          </div>
          <div className="h-2 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{
                width: `${progress}%`,
                background: `linear-gradient(90deg, ${levelInfo[currentLevel].color}90, ${levelInfo[currentLevel].color})`,
              }}
            ></div>
          </div>
          <div className="mt-2 flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: levelInfo[currentLevel].color }}></div>
            <span className="text-white/50 text-sm">{levelInfo[currentLevel].name}</span>
          </div>
        </div>
      </div>

      {/* Question */}
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="max-w-2xl w-full">
          <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/10 shadow-2xl">
            <p className="text-xl sm:text-2xl text-white font-medium mb-8 leading-relaxed">
              {questions[currentQuestion].text}
            </p>

            {/* Rating Scale */}
            <div className="space-y-4">
              <div className="flex justify-between text-sm text-white/40 px-1">
                <span>Strongly disagree</span>
                <span>Strongly agree</span>
              </div>
              <div className="flex gap-2 sm:gap-3">
                {[1, 2, 3, 4, 5].map((value) => (
                  <button
                    key={value}
                    onClick={() => handleAnswer(value)}
                    className={`flex-1 py-4 sm:py-5 rounded-xl font-semibold text-lg transition-all duration-200 ${
                      answers[questions[currentQuestion].id] === value
                        ? 'bg-white text-indigo-900 scale-105 shadow-lg shadow-white/20'
                        : 'bg-white/10 text-white hover:bg-white/15 border border-white/10'
                    }`}
                  >
                    {value}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="mt-6 flex justify-between items-center">
            <button
              onClick={() => currentQuestion > 0 && setCurrentQuestion(currentQuestion - 1)}
              disabled={currentQuestion === 0}
              className="px-4 sm:px-6 py-2 text-white/50 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            >
              ← Previous
            </button>
            
            {allAnswered && (
              <button
                onClick={() => setView('results')}
                className="px-6 sm:px-8 py-3 bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold rounded-xl hover:from-indigo-600 hover:to-purple-600 transition-all shadow-lg shadow-purple-500/25"
              >
                View Results →
              </button>
            )}
            
            <button
              onClick={() => currentQuestion < questions.length - 1 && setCurrentQuestion(currentQuestion + 1)}
              disabled={currentQuestion === questions.length - 1}
              className="px-4 sm:px-6 py-2 text-white/50 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            >
              Next →
            </button>
          </div>

          {/* Question Indicators */}
          <div className="mt-8 flex flex-wrap justify-center gap-1.5">
            {questions.map((q, index) => (
              <button
                key={q.id}
                onClick={() => setCurrentQuestion(index)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  index === currentQuestion
                    ? 'scale-150 ring-2 ring-white/30'
                    : answers[q.id]
                    ? 'opacity-100'
                    : 'opacity-25'
                }`}
                style={{
                  backgroundColor: index === currentQuestion || answers[q.id] 
                    ? levelInfo[q.level].color 
                    : 'white'
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
