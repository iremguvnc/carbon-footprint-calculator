const emissions = {
  transport: 0,
  energy: 0,
  food: 0,
  waste: 0
};
                /* sayfa arası geçiş */
function showPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById('page-' + pageId);
  if (target) target.classList.add('active');
  closeDrawer();
  if (pageId === 'calculator') renderResults();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
                        /* hamburger menü kontrolü */
function toggleDrawer() {
  const drawer = document.getElementById('drawer');
  const overlay = document.getElementById('drawerOverlay');
  drawer.classList.toggle('open');
  overlay.classList.toggle('active');
}
 
function closeDrawer() {
  document.getElementById('drawer').classList.remove('open');
  document.getElementById('drawerOverlay').classList.remove('active');
}
 
                                /* canlı hesap için (Input sayfasında anlık güncelleme)*/
function calcTransport() {
  const factor = parseFloat(document.getElementById('transportType').value) || 0;
  const km = parseFloat(document.getElementById('transportKm').value) || 0;
  emissions.transport = factor * km;
  const el = document.getElementById('transportResult');
  el.textContent = emissions.transport.toFixed(2) + ' kg CO₂';
  highlightResult(el, emissions.transport);
}
 
function calcEnergy() {
  const factor = parseFloat(document.getElementById('energyType').value) || 0;
  const kwh = parseFloat(document.getElementById('energyKwh').value) || 0;
  emissions.energy = factor * kwh;
  const el = document.getElementById('energyResult');
  el.textContent = emissions.energy.toFixed(2) + ' kg CO₂';
  highlightResult(el, emissions.energy);
}
 
function calcFood() {
  const factor = parseFloat(document.getElementById('foodType').value) || 0;
  const days = parseFloat(document.getElementById('foodDays').value) || 0;
  emissions.food = factor * days;
  const el = document.getElementById('foodResult');
  el.textContent = emissions.food.toFixed(2) + ' kg CO₂';
  highlightResult(el, emissions.food);
}
 
function calcWaste() {
  const factor = parseFloat(document.getElementById('wasteType').value) || 0;
  const kg = parseFloat(document.getElementById('wasteKg').value) || 0;
  emissions.waste = factor * kg;
  const el = document.getElementById('wasteResult');
  const display = emissions.waste.toFixed(2) + ' kg CO₂';
  el.textContent = emissions.waste < 0 ? display + ' ✓' : display;
  highlightResult(el, emissions.waste);
}
 
function highlightResult(el, value) {
  el.style.color = value < 0 ? '#4ade80' : value > 100 ? '#f87171' : '#4ade80';
}
                               /* hesapla sonra sonuç */
function calculateAll() {
  calcTransport();
  calcEnergy();
  calcFood();
  calcWaste();
  showPage('calculator');
}
                          /* sonuç sayfası render için*/
function renderResults() {
  const total = emissions.transport + emissions.energy + emissions.food + emissions.waste;
 
  document.getElementById('res-transport').textContent = emissions.transport.toFixed(2) + ' kg CO₂';
  document.getElementById('res-energy').textContent    = emissions.energy.toFixed(2) + ' kg CO₂';
  document.getElementById('res-food').textContent      = emissions.food.toFixed(2) + ' kg CO₂';
  document.getElementById('res-waste').textContent     = emissions.waste.toFixed(2) + (emissions.waste < 0 ? ' kg CO₂ ✓' : ' kg CO₂');
  document.getElementById('res-total').textContent     = total.toFixed(2) + ' kg CO₂';
  document.getElementById('gaugeText').textContent     = total.toFixed(1);
 
  animateGauge(total);
 
  renderFeedback(total);
}
                /* gösterge animasyon*/
function animateGauge(total) {
  const path = document.getElementById('gaugePath');
  const maxVal = 500; 
  const circumference = 251.2;
 
  // oranı sınırı [0, 1]
  const ratio = Math.min(Math.max(total / maxVal, 0), 1);
  const offset = circumference * (1 - ratio);
 
  let color;
  if (total < 0)    color = '#4ade80';
  else if (total < 100) color = '#4ade80';
  else if (total < 250) color = '#facc15';
  else if (total < 400) color = '#fb923c';
  else              color = '#f87171';
 
  path.style.transition = 'stroke-dashoffset 1s ease, stroke 0.5s';
  path.setAttribute('stroke', color);
  path.style.strokeDashoffset = offset;
}
 
                              /* geri bildrim kartı*/
function renderFeedback(total) {
  const card   = document.getElementById('feedbackCard');
  const emoji  = document.getElementById('feedbackEmoji');
  const title  = document.getElementById('feedbackTitle');
  const text   = document.getElementById('feedbackText');
  const tips   = document.getElementById('tipsList');
 
  card.classList.remove('low', 'mid', 'high');
 
  let level, emojiChar, titleText, descText, tipItems;
 
  if (total < 0) {
    level = 'low';
    emojiChar = '🌟';
    titleText = 'Great! You are carbon negative!';
    descText = 'Thanks to your recycling contribution, your total carbon footprint is below zero. You are a true environmental hero!';
    tipItems = [
      'Continue these habits and inspire those around you.',
      'Continue participating in recycling programs.',
      'Set an example by maintaining your preference for a plant-based diet.'
    ];
  } else if (total <= 100) {
    level = 'low';
    emojiChar = '🌿';
    titleText = 'Congratulations! Low Carbon Footprint';
    descText = `Your total carbon footprint ${total.toFixed(1)} kg CO₂. That's a pretty low level! A sustainable lifestyle makes a huge difference for the planet.`;
    tipItems = [
      'Continue exploring renewable energy sources.',
      'Continue using public transport or cycling.',
      'Share your plant-based eating habits with those around you.'
    ];
  } else if (total <= 250) {
    level = 'mid';
    emojiChar = '⚠️';
    titleText = 'Intermediate Level — Can be improved';
    descText = `Your total carbon footprint ${total.toFixed(1)} kg CO₂. You're creating a moderate impact. With a few minor changes, you can significantly reduce it.`;
    tipItems = [
      'For short distances, try cycling or walking.',
      'Reduce energy consumption at home with LED bulbs and smart plugs.',
      'Reduce meat consumption 1-2 days a week (Meatless Monday).',
      'Develop recycling habits; separate your waste.'
    ];
  } else if (total <= 400) {
    level = 'high';
    emojiChar = '🔴';
    titleText = 'High — Urgent Action Required';
    descText = `Your total carbon footprint ${total.toFixed(1)} kg CO₂. This level has a significant impact on the environment. You can make a big difference by taking the following steps.`;
    tipItems = [
      'Reduce air travel; choose trains whenever possible.',
      'Switch your energy provider to a company that offers a renewable energy package.',
      'Try a vegan or vegetarian diet — that is where you will achieve the greatest carbon footprint.',
      'Adopt zero-waste shopping habits.',
      'Participate in carbon offsetting programs.'
    ];
  } else {
    level = 'high';
    emojiChar = '🚨';
    titleText = 'Critical Level — Act Now!';
    descText = `Your total carbon footprint ${total.toFixed(1)} kg CO₂. This is a very high level. Making urgent changes is critical for the health of the planet.`;
    tipItems = [
      'Minimize air travel; video conferencing is an alternative.',
      'Consider electric or hybrid vehicles.',
      'Improve your homes insulation and install a smart thermostat.',
      'Switch to a completely plant-based diet.',
      'Get professional carbon footprint advice.',
      'Buy carbon offsetting certificates.'
    ];
  }
 
  card.classList.add(level);
  emoji.textContent = emojiChar;
  title.textContent = titleText;
  text.textContent  = descText;
 
  tips.innerHTML = '';
  tipItems.forEach(tip => {
    const li = document.createElement('li');
    li.textContent = tip;
    tips.appendChild(li);
  });
}
 
                                        /*Input sayfası canlı hesaplama */
document.addEventListener('DOMContentLoaded', () => {
 
  // Transportation
  document.getElementById('transportType').addEventListener('change', calcTransport);
  document.getElementById('transportKm').addEventListener('input', calcTransport);
 
  // Energy
  document.getElementById('energyType').addEventListener('change', calcEnergy);
  document.getElementById('energyKwh').addEventListener('input', calcEnergy);
 
  // Food
  document.getElementById('foodType').addEventListener('change', calcFood);
  document.getElementById('foodDays').addEventListener('input', calcFood);
 
  // Waste
  document.getElementById('wasteType').addEventListener('change', calcWaste);
  document.getElementById('wasteKg').addEventListener('input', calcWaste);
 
  // esc ile drawer'ı kapama
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeDrawer();
  });
});