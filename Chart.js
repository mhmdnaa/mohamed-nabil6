function showPage(page,el){
  document.querySelectorAll('#today,#launches,#planets')
    .forEach(s=>s.classList.add('hidden'))
  document.getElementById(page).classList.remove('hidden')

  document.querySelectorAll('.menu a')
    .forEach(a=>a.classList.remove('active'))
  el.classList.add('active')

  document.getElementById('title').innerText =
    page==='today'?'Today in Space':
    page==='launches'?'Upcoming Launches':'Planets'
}
