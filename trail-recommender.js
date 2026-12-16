/* Motor puro e explicável do recomendador de trilhas.
 * O catálogo é fornecido pela mesa; este arquivo não contém conteúdo oficial. */
(function (root) {
  const metricForStyle = {
    dano: 'offense', defesa: 'defense', suporte: 'support', controle: 'control',
    rituais: 'ritual', versatilidade: 'versatility', investigacao: 'investigation', combos: 'synergy'
  };
  const metricForPriority = {
    'dano maximo': 'offense', sobrevivencia: 'defense', 'economia de pe': 'pe',
    combos: 'synergy', suporte: 'support', equilibrio: 'balance'
  };
  const normalize = (value = '') => String(value).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  const words = (value = '') => normalize(value).split(/[^a-z0-9]+/).filter(word => word.length > 2);
  const metric = (trail, key) => Math.max(0, Math.min(5, Number(trail.metrics?.[key]) || 0));
  const complexityGap = (wanted, actual) => Math.abs((['simples', 'intermediaria', 'avancada'].indexOf(normalize(wanted))) - (['simples', 'intermediaria', 'avancada'].indexOf(normalize(actual))));

  function scoreTrail(trail, profile) {
    const style = normalize(profile.style);
    const priority = normalize(profile.priority);
    const styleMetric = metricForStyle[style];
    const priorityMetric = metricForPriority[priority];
    const supportedStyles = (trail.styles || []).map(normalize);
    const minNex = Number(trail.minNex) || 0;
    const nex = Math.max(0, Number(profile.nex) || 0);
    if (normalize(trail.className) !== normalize(profile.className) || minNex > nex) return null;

    let points = 8;
    const reasons = [];
    if (supportedStyles.includes(style)) { points += 27; reasons.push(`O estilo ${profile.style} está entre os estilos recomendados.`); }
    else if (styleMetric && metric(trail, styleMetric) >= 4) { points += 17; reasons.push(`O potencial de ${profile.style} é alto no cadastro da trilha.`); }
    if (priorityMetric) {
      const value = metric(trail, priorityMetric);
      points += value * 6;
      if (value >= 4) reasons.push(`Tem foco forte em ${profile.priority}.`);
    }
    if (styleMetric) points += metric(trail, styleMetric) * 3;
    const gap = complexityGap(profile.complexity, trail.complexity);
    points += [15, 8, 1][Math.min(2, gap)];
    if (gap === 0) reasons.push(`A complexidade ${trail.complexity} corresponde à desejada.`);
    const unlocked = (trail.abilities || []).filter(ability => Number(ability.nex) <= nex).length;
    if (unlocked) { points += Math.min(10, unlocked * 3); reasons.push(`${unlocked} habilidade(s) cadastrada(s) já estão disponíveis no NEX informado.`); }
    const haystack = words([trail.description, trail.strengths, trail.synergies?.notes, ...(trail.synergies?.attributes || []), ...(trail.synergies?.powers || []), ...(trail.synergies?.equipment || [])].join(' '));
    const matches = words(profile.preferences).filter(word => haystack.includes(word));
    if (matches.length) { points += Math.min(10, matches.length * 3); reasons.push(`Considera suas preferências: ${matches.slice(0, 3).join(', ')}.`); }
    if (profile.attributes && Array.isArray(trail.synergies?.attributes)) {
      const attributes = trail.synergies.attributes.map(normalize);
      const aligned = Object.entries(profile.attributes).filter(([key, value]) => Number(value) >= 2 && attributes.some(item => item.includes(normalize(key))));
      if (aligned.length) { points += Math.min(8, aligned.length * 3); reasons.push(`Há sinergia cadastrada com atributos da ficha atual.`); }
    }
    if (!reasons.length) reasons.push('A classe, o NEX e os parâmetros básicos são compatíveis.');
    return { ...trail, score: Math.max(0, Math.min(100, Math.round(points))), reasons, unlockedAbilities: unlocked };
  }

  function recommend(trails, profile) {
    return trails
      .map(trail => scoreTrail(trail, profile))
      .filter(Boolean)
      .sort((a, b) => b.score - a.score || a.name.localeCompare(b.name, 'pt-BR'))
      .slice(0, 3);
  }

  const api = { recommend, scoreTrail, normalize, metricForStyle, metricForPriority };
  root.TrailRecommender = api;
  if (typeof module !== 'undefined') module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
